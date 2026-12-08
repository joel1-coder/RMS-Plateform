const Publication = require('../models/Publication.model');
const User = require('../models/User.model');
const { AppError, asyncHandler } = require('../middlewares/errorHandler');
const { publicFileUrl } = require('../services/storageService');

function formatPub(pub) {
  const doc = pub.toObject();
  doc.id = doc._id;
  delete doc._id;
  delete doc.__v;
  return doc;
}

const listPublications = asyncHandler(async (req, res) => {
  const filters = {};
  if (req.query.status) filters.status = req.query.status;
  if (req.query.scholarId) filters.scholarId = req.query.scholarId;

  if (req.user.role === 'scholar') {
    filters.scholarId = req.user.id;
  }

  if (req.query.search) {
    const s = new RegExp(req.query.search, 'i');
    filters.$or = [{ scholar: s }, { title: s }, { journal: s }];
  }

  const pubs = await Publication.find(filters).sort({ date: -1 });
  res.json(pubs.map(formatPub));
});

const createPublication = asyncHandler(async (req, res) => {
  const scholarId = req.user.id;
  const scholar = await User.findById(scholarId);
  if (!scholar) throw new AppError('Scholar user not found', 404);

  const journalVal = req.body.journal || 
                     req.body.journalName || 
                     req.body.conferenceName || 
                     req.body.bookTitle || 
                     req.body.bookAuthoredTitle || 
                     req.body.bookEditedTitle || 
                     req.body.patentOffice || 
                     req.body.copyrightOffice || 
                     'Unknown';

  const payload = {
    scholar: scholar.name,
    scholarId: scholar._id,
    title: req.body.title || 'Untitled Publication',
    journal: journalVal,
    pubType: req.body.pubType || req.body.type || 'Journal Publishing',
    doi: req.body.doi || '',
    status: req.body.status || 'Submitted',
    date: req.body.date || (req.body.year ? `${req.body.year}-01-01` : new Date().toISOString().slice(0, 10)),
    fileUrl: req.file ? publicFileUrl(req.file, 'publication') : (req.body.fileUrl || '')
  };

  const pub = await Publication.create(payload);
  res.status(201).json(formatPub(pub));
});

const updatePublication = asyncHandler(async (req, res) => {
  const existing = await Publication.findById(req.params.id);
  if (!existing) throw new AppError('Publication not found', 404);

  if (req.user.role === 'scholar' && existing.scholarId.toString() !== req.user.id) {
    throw new AppError('Access denied', 403);
  }

  const pub = await Publication.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  res.json(formatPub(pub));
});

const deletePublication = asyncHandler(async (req, res) => {
  const existing = await Publication.findById(req.params.id);
  if (!existing) throw new AppError('Publication not found', 404);

  if (req.user.role === 'scholar' && existing.scholarId.toString() !== req.user.id) {
    throw new AppError('Access denied', 403);
  }

  await Publication.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'Publication deleted' });
});

module.exports = { listPublications, createPublication, updatePublication, deletePublication };
