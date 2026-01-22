const fs = require('fs');

const authors = ['Amit', 'Neha', 'Ravi', 'Sonal', 'Karan', 'Priya', 'Vikram', 'Anita', 'Rahul', 'Sneha'];
const institutions = ['NIT', 'IIM', 'IIT', 'DU', 'JNU'];

const photos = [];

for (let i = 1; i <= 300; i++) {
    photos.push({
        id: i,
        title: `Photo ${i}`,
        author: authors[i % authors.length],
        institution: institutions[i % institutions.length],
        url: `https://picsum.photos/300/200?random=${i}`
    });
}

const data = { photos };

fs.writeFileSync('db.json', JSON.stringify(data, null, 2));
console.log('Mock data generated in db.json', data);