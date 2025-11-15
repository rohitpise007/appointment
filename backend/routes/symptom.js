const express = require('express');
const router = express.Router();

// Very simple, replace with better KB later
const diseaseDB = [
  { name: 'Common Cold', symptoms: ['cough','sneeze','runny nose'] },
  { name: 'Flu', symptoms: ['fever','body ache','headache','cough'] },
  { name: 'COVID-19', symptoms: ['fever','dry cough','loss of smell','difficulty breathing'] },
];

router.post('/check', (req, res) => {
  const { symptoms = [], temp } = req.body;
  const normalized = symptoms.map(s => s.toLowerCase().trim());
  const hits = diseaseDB.map(d => {
    const matched = d.symptoms.filter(s => normalized.includes(s)).length;
    return { name: d.name, score: matched / d.symptoms.length };
  }).filter(x => x.score > 0);
  hits.sort((a,b) => b.score - a.score);
  res.json({
    probable: hits,
    tempAdvice: temp >= 100.4 ? 'High temperature — consult doctor' : 'Temperature normal'
  });
});

module.exports = router;
