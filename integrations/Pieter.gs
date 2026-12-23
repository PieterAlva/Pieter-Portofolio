// Run authorizePortfolio once from the editor as the owner.
// Deployment-specific values are supplied in Script Properties or at local staging.
function authorizePortfolio() {
  const config = settings_();
  const sheet = openInbox_(config);
  DriveApp.getFolderById(config.covers).getName();
  return sheet.getName();
}

function settings_() {
  const p = PropertiesService.getScriptProperties();
  return {
    sheet: p.getProperty('SHEET_ID'),
    attachments: p.getProperty('ATTACHMENTS_ID'),
    covers: p.getProperty('COVERS_ID'),
    digest: p.getProperty('SECRET_SHA256')
  };
}

function openInbox_(config) {
  const spreadsheet = DriveApp.getFileById(config.sheet);
  const folder = DriveApp.getFolderById(config.attachments);
  if ([spreadsheet, folder].some(item => item.getSharingAccess() !== DriveApp.Access.PRIVATE || item.getEditors().length || item.getViewers().length)) throw Error('privacy');
  const sheet = SpreadsheetApp.openById(config.sheet).getSheetByName('Pesan');
  inboxLayout_(sheet);
  return sheet;
}

function inboxLayout_(sheet) {
  const header = sheet.getRange('B5:J5').getDisplayValues()[0];
  const original = ['Diterima (WIB)','Nama','Email','Subjek','Isi pesan','Lampiran Drive','Status','ID pesan'];
  const current = original.slice();
  current.splice(3,0,'HP/WhatsApp');
  if (header.join('|') === current.join('|')) return 10;
  if (header.slice(0,8).join('|') === original.join('|')) return 9;
  throw Error('layout');
}

function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    if (!e.postData || e.postData.length > 21040000) return json_({ok:false});
    const input = JSON.parse(e.postData.contents);
    const config = settings_();
    if (!input.secret || typeof input.secret !== 'string' || input.secret.length < 32) return json_({ok:false});
    const digest = Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,input.secret));
    if (digest !== config.digest) return json_({ok:false});
    if (input.action === 'cover') {
      if (!/^[a-z0-9-]+\.webp$/.test(input.name)) return json_({ok:false});
      const files = DriveApp.getFolderById(config.covers).getFilesByName(input.name);
      if (!files.hasNext()) return json_({ok:false});
      const file = files.next();
      if (file.getSize() > 2000000 || file.getMimeType() !== 'image/webp') return json_({ok:false});
      return json_({ok:true, image:Utilities.base64Encode(file.getBlob().getBytes())});
    }
    if (input.action === 'health') return json_({ok:authorizePortfolio() === 'Pesan',revision:7});
    if (!/^[a-f0-9-]{36}$/.test(input.id) || !/^[a-f0-9]{64}$/.test(input.sender)) return json_({ok:false});
    if (input.action === 'stage' || input.action === 'take') return part_(input);
    if (input.action !== 'message') return json_({ok:false});
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      return save_(config,input);
    } finally {
      lock.releaseLock();
    }
  } catch (_) {
    return json_({ok:false});
  }
}

// One 3 MiB part is 4 MiB of base64. Keep cache entries under 100 KB.
function part_(input) {
  if (!/^[0-3]$/.test(input.part)) return json_({ok:false});
  const cache = CacheService.getScriptCache();
  const prefix = input.sender + ':' + input.id + ':' + input.part + ':';
  const step = 96 * 1024;
  const keys = Array.from({length: Math.ceil(4194304 / step)}, (_, i) => prefix + i);
  if (input.action === 'stage') {
    if (!input.image || input.image.length !== 4194304) return json_({ok:false});
    const counter = 'parts:' + input.sender;
    const n = Number(cache.get(counter) || 0);
    if (n >= 24) return json_({ok:false,limited:true});
    cache.put(counter,String(n+1),600);
    const data = {};
    keys.forEach((key, i) => { data[key] = input.image.slice(i*step,(i+1)*step); });
    cache.putAll(data,600);
    return json_({ok:true});
  }
  const data = cache.getAll(keys);
  if (!keys.every(k => data[k])) return json_({ok:false});
  cache.removeAll(keys);
  return json_({ok:true,image:keys.map(k => data[k]).join('')});
}

// Called under the same script lock as the inbox write.
function attachmentFolder_(root, receivedAt) {
  const months = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
  const [year, month] = Utilities.formatDate(receivedAt,'Asia/Jakarta','yyyy-MM').split('-');
  const title = months[Number(month)-1] + ' ' + year;
  const matches = root.getFoldersByName(title);
  const folder = matches.hasNext() ? matches.next() : root.createFolder(title);
  if (matches.hasNext()) throw Error('duplicate monthly folders');
  if (folder.getSharingAccess() !== DriveApp.Access.PRIVATE || folder.getEditors().length || folder.getViewers().length) throw Error('privacy');
  return folder;
}

function save_(config, input) {
  const sheet = openInbox_(config);
  const idCol = inboxLayout_(sheet);
  const last = Math.max(5,sheet.getLastRow());
  const ids = last > 5 ? sheet.getRange(6,idCol,last-5,1).getDisplayValues().flat() : [];
  if (ids.includes(input.id)) return json_({ok:true,id:input.id,created:false});
  const cache = CacheService.getScriptCache();
  const count = Number(cache.get(input.sender) || 0);
  if (count >= 5) return json_({ok:false,limited:true});
  let phone = input.phone || '';
  let message = input.message;
  // Requests from the previous website put the number on the first line.
  if (input.phone === undefined) {
    const old = /^HP\/WhatsApp: (\+?[0-9 ()-]{8,25})\r?\n\r?\n/.exec(message);
    if (old) {
      phone = old[1];
      message = message.slice(old[0].length);
    }
  }
  const values = [input.name,input.email,input.subject,message];
  if (idCol === 10) values.splice(2,0,phone);
  else if (phone) values[3] = message + '\n\nHP/WhatsApp: ' + phone;
  const fields = values.map(value => /^[\s\u200b]*[=+@-]/.test(value) ? "'" + value : value);
  const row = 6 + ids.filter(Boolean).length;
  let target = row;
  while (target <= last && !sheet.getRange(target,2,1,idCol-1).isBlank()) target++;
  if (target > sheet.getMaxRows()) sheet.insertRowAfter(sheet.getMaxRows());
  const receivedAt = new Date();
  // Older deployments send one image at the top level.
  const uploads = input.attachments || (input.image ? [input] : []);
  if (!Array.isArray(uploads) || uploads.length > 3 || (input.attachments && !uploads.length)) throw Error('count');
  const types = {pdf:'application/pdf',jpg:'image/jpeg',png:'image/png',webp:'image/webp'};
  const folder = uploads.length ? attachmentFolder_(DriveApp.getFolderById(config.attachments),receivedAt) : null;
  const url = uploads.map((upload,index) => {
    const ext = upload.extension || 'webp';
    if (!Object.prototype.hasOwnProperty.call(types,ext)) throw Error('file type');
    const suffix = index ? '-' + (index + 1) : '';
    const name = 'pesan-' + input.id + suffix + '.' + ext;
    const bytes = Utilities.base64Decode(upload.image);
    if (!bytes.length || bytes.length > 15728640) throw Error('size');
    const matches = folder.getFilesByName(name);
    const file = matches.hasNext() ? matches.next() : folder.createFile(Utilities.newBlob(bytes,types[ext],name));
    if (file.getSharingAccess() !== DriveApp.Access.PRIVATE || file.getEditors().length || file.getViewers().length) throw Error('privacy');
    return file.getUrl();
  }).join('\n');
  if (idCol === 10) sheet.getRange(target,5).setNumberFormat('@');
  sheet.getRange(target,idCol-3,1,2).setWrap(true);
  sheet.getRange(target,2,1,idCol-1).setValues([[receivedAt,...fields,url,'Baru',input.id]]);
  SpreadsheetApp.flush();
  sheet.autoResizeRows(target,1);
  const stored = sheet.getRange(target,idCol-2,1,3).getValues()[0];
  if(stored[0]!==url || stored[1]!=='Baru' || stored[2]!==input.id) throw Error('verify');
  cache.put(input.sender,String(count+1),600);
  return json_({ok:true,id:input.id,created:true});
}
