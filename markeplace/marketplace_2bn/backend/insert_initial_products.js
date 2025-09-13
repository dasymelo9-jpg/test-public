const mongoose = require('mongoose');
const Section = require('./composant_back/Section');
const { Product } = require('./composant_back/ProductManager');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI;

async function seed() {
  await mongoose.connect(MONGODB_URI);


  // Section documents disponible
  let section = await Section.findOne({ key: 'nos-documents-disponible' });
  if (!section) {
    section = await Section.create({
      name: 'Nos documents disponible',
      key: 'nos-documents-disponible',
      class: 'sections',
    });
  }

  // Section business
  let businessSection = await Section.findOne({ key: 'business' });
  if (!businessSection) {
    businessSection = await Section.create({
      name: 'Business',
      key: 'business',
      class: 'sections',
    });
  }

  // Produits à créer
  const products = [
    {
      name: 'Monter un plan financier',
      type: 'Word',
      price: '15000',
      description: 'Document Word pour monter un plan financier.',
      section: section.key,
      fileUrl: 'https://file-examples.com/wp-content/uploads/2017/02/file-sample_100kB.doc',
      image: '',
      color: '#2b579a',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/word/word-original.svg',
    },
    {
      name: 'Faire un business plan',
      type: 'Excel',
      price: '30000',
      description: 'Fichier Excel pour faire un business plan.',
      section: section.key,
      fileUrl: 'https://file-examples.com/wp-content/uploads/2017/02/file_example_XLS_10.xls',
      image: '',
      color: '#217346',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/excel/excel-original.svg',
    },
    {
      name: 'Gerer un projet avec ms project',
      type: 'PowerPoint',
      price: '20000',
      description: 'Présentation PowerPoint pour gérer un projet.',
      section: section.key,
      fileUrl: 'https://file-examples.com/wp-content/uploads/2017/08/file_example_PPT_500kB.ppt',
      image: '',
      color: '#d24726',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/powerpoint/powerpoint-original.svg',
    },
    {
      name: 'Les fondamentaux de sage',
      type: 'PDF',
      price: '45000',
      description: 'PDF sur les fondamentaux de Sage.',
      section: section.key,
      fileUrl: 'https://file-examples.com/wp-content/uploads/2017/10/file-example_PDF_1MB.pdf',
      image: '',
      color: '#e03e2f',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/file-type-pdf/file-type-pdf-original.svg',
    },
    // Nouveau produit Business
    {
      name: 'Matrice Business Plan',
      type: 'Excel',
      price: '25000',
      description: 'Matrice Excel complète pour construire un business plan professionnel.',
      section: businessSection.key,
      fileUrl: '/assets/documents/matrice%20business%20plan.xlsx',
      image: '',
      color: '#217346',
      icon: '/src/assets/icons/excel.svg',
    },
  ];

  for (const prod of products) {
    const exists = await Product.findOne({ name: prod.name, section: prod.section });
    if (!exists) {
      await Product.create(prod);
      console.log(`Produit ajouté : ${prod.name}`);
    } else {
      console.log(`Déjà existant : ${prod.name}`);
    }
  }

  await mongoose.disconnect();
  console.log('Insertion terminée.');
}

seed();
