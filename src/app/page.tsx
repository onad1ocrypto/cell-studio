'use client';

import React, { useState, useEffect } from 'react';

interface OrganelleContent {
  name: string;
  desc: string;
  location: string;
}

interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
}

interface CellContent {
  name: string;
  type: string;
  description: string;
  funFact: string;
  microscopeDesc: string;
  extendedNotes: string;
  quiz: QuizQuestion[];
  organelles: {
    [key: string]: OrganelleContent;
  };
}

interface Cell {
  id: string;
  localImgUrl: string;
  xrayImgUrl: string;
  organelleKeys: string[];
  en: CellContent;
  id_lang: CellContent;
}

const CELL_DATABASE: Cell[] = [
  {
    id: 'animal',
    localImgUrl: '/cells/animal.png',
    xrayImgUrl: '/cells/animal-xray.png',
    organelleKeys: ['mitochondria', 'nucleus', 'golgi'],
    en: {
      name: 'Animal Cell',
      type: 'Eukaryotic Cell',
      description: 'Animal cells are typical eukaryotic cells, enclosed by a plasma membrane and containing a membrane-bound nucleus and organelles.',
      funFact: 'Unlike plant cells, animal cells do not have a rigid cell wall, allowing flexible shapes.',
      microscopeDesc: 'Fluorescent confocal imaging showing deep distribution of active cellular components.',
      extendedNotes: 'Deep Research: Animal cells operate via precise compartmentalization. Their lack of a cell wall allowed multicellular organisms to develop highly specialized tissues like nerves and muscles.',
      quiz: [
        { question: 'Which organelle is considered the powerhouse of the animal cell?', options: ['Nucleus', 'Mitochondria', 'Golgi Apparatus', 'Lysosome'], correctIndex: 1 },
        { question: 'Unlike plant cells, animal cells completely lack a...', options: ['Plasma Membrane', 'Cytoplasm', 'Rigid Cell Wall', 'Mitochondria'], correctIndex: 2 },
        { question: 'What is the function of the Golgi Apparatus?', options: ['Synthesize DNA', 'Package and distribute proteins', 'Produce cellular energy', 'Digest cellular waste'], correctIndex: 1 },
        { question: 'Which structure controls what enters and leaves the animal cell?', options: ['Plasma Membrane', 'Cell Wall', 'Endoplasmic Reticulum', 'Nuclear Envelope'], correctIndex: 0 },
        { question: 'Where is the cell genetic DNA stored?', options: ['Cytoplasm', 'Lysosome', 'Nucleus', 'Golgi Body'], correctIndex: 2 }
      ],
      organelles: {
        mitochondria: { name: 'Mitochondria', desc: 'The powerhouse of the cell generating ATP.', location: 'Cytoplasm' },
        nucleus: { name: 'Nucleus', desc: 'The cell command center storing genetic DNA.', location: 'Center of the cell' },
        golgi: { name: 'Golgi Apparatus', desc: 'Packages and distributes proteins manufactured by the cell.', location: 'Near the endoplasmic reticulum' }
      }
    },
    id_lang: {
      name: 'Sel Hewan',
      type: 'Sel Eukariotik',
      description: 'Sel hewan adalah sel eukariotik khas, dibungkus oleh membran plasma dan berisi inti sel serta organel terikat membran.',
      funFact: 'Tidak seperti sel tumbuhan, sel hewan tidak memiliki dinding sel yang kaku sehingga bentuknya fleksibel.',
      microscopeDesc: 'Pencitraan konfokal fluoresen menunjukkan distribusi mendalam dari komponen sel aktif.',
      extendedNotes: 'Riset Mendalam: Sel hewan bekerja melalui kompartemen yang presisi. Tidak adanya dinding sel memungkinkan organisme multiseluler mengembangkan jaringan yang sangat terspesialisasi seperti saraf dan otot.',
      quiz: [
        { question: 'Organel mana yang dianggap sebagai pusat energi utama sel hewan?', options: ['Nukleus', 'Mitokondria', 'Badan Golgi', 'Lisosom'], correctIndex: 1 },
        { question: 'Tidak seperti sel tumbuhan, sel hewan sama sekali tidak memiliki...', options: ['Membran Plasma', 'Sitoplasma', 'Dinding Sel Kaku', 'Mitokondria'], correctIndex: 2 },
        { question: 'Apa fungsi utama dari Badan Golgi?', options: ['Sintesis DNA', 'Mengemas dan mendistribusikan protein', 'Menghasilkan energi sel', 'Mencerna limbah sel'], correctIndex: 1 },
        { question: 'Struktur mana yang mengontrol zat keluar masuk pada sel hewan?', options: ['Membran Plasma', 'Dinding Sel', 'Retikulum Endoplasma', 'Membran Inti'], correctIndex: 0 },
        { question: 'Di manakah DNA genetik sel hewan disimpan?', options: ['Sitoplasma', 'Lisosom', 'Nukleus', 'Badan Golgi'], correctIndex: 2 }
      ],
      organelles: {
        mitochondria: { name: 'Mitokondria', desc: 'Pusat energi utama sel yang menghasilkan ATP.', location: 'Sitoplasma' },
        nucleus: { name: 'Inti Sel (Nukleus)', desc: 'Pusat komando sel yang menyimpan DNA genetik.', location: 'Tengah sel' },
        golgi: { name: 'Badan Golgi', desc: 'Mengemas dan mendistribusikan protein yang diproduksi sel.', location: 'Dekat retikulum endoplasma' }
      }
    }
  },
  {
    id: 'plant',
    localImgUrl: '/cells/plant.png',
    xrayImgUrl: '/cells/plant-xray.png',
    organelleKeys: ['chloroplast', 'cellwall', 'vacuole'],
    en: {
      name: 'Plant Cell',
      type: 'Eukaryotic Cell',
      description: 'Plant cells are eukaryotic cells present in green plants, characterized by rigid protective walls and chloroplasts.',
      funFact: 'Plant cells communicate through microscopic channels called plasmodesmata piercing the walls.',
      microscopeDesc: 'Stained selection highlighting complex rectangular grid cells and chlorophyll nodes.',
      extendedNotes: 'Deep Research: Plant cell architecture utilizes a dual support network: the structural cellulose wall externally, and the high-volume central vacuole internally creating turgor pressure.',
      quiz: [
        { question: 'Which organelle captures solar light for photosynthesis?', options: ['Central Vacuole', 'Chloroplast', 'Cell Wall', 'Nucleus'], correctIndex: 1 },
        { question: 'What micro-channels pierce plant walls to allow communication?', options: ['Axons', 'Flagella', 'Plasmodesmata', 'Lysosomes'], correctIndex: 2 },
        { question: 'The rigid outer layer of a plant cell is composed mainly of...', options: ['Lipids', 'Chitin', 'Proteins', 'Cellulose'], correctIndex: 3 },
        { question: 'What is the primary function of the Central Vacuole?', options: ['Store water and maintain turgor pressure', 'Generate electrical signals', 'Perform cellular respiration', 'Synthesize proteins'], correctIndex: 0 },
        { question: 'Which green pigment inside chloroplasts absorbs light energy?', options: ['Hemoglobin', 'Chlorophyll', 'Carotenoid', 'Melanin'], correctIndex: 1 }
      ],
      organelles: {
        chloroplast: { name: 'Chloroplast', desc: 'Converts solar light energy into chemical energy via photosynthesis.', location: 'Leaves and green tissues' },
        cellwall: { name: 'Cell Wall', desc: 'Rigid outer layer providing structural strength and protection.', location: 'Outer boundary of the cell' },
        vacuole: { name: 'Central Vacuole', desc: 'Large storage vacuole regulating water pressure and turgidity.', location: 'Center of the cytoplasm' }
      }
    },
    id_lang: {
      name: 'Sel Tumbuhan',
      type: 'Sel Eukariotik',
      description: 'Sel tumbuhan adalah sel eukariotik yang ada pada tumbuhan hijau, ditandai dengan dinding pelindung kaku dan kloroplas.',
      funFact: 'Sel tumbuhan berkomunikasi melalui saluran mikroskopis bernama plasmodesmata yang menembus dinding sel.',
      microscopeDesc: 'Seleksi pewarnaan menyoroti jaringan kisi persegi panjang yang kompleks dan nodus klorofil.',
      extendedNotes: 'Riset Mendalam: Arsitektur sel tumbuhan memanfaatkan jaringan pendukung ganda: dinding selulosa struktural di bagian luar, dan vakuola sentral bervolume besar di bagian dalam.',
      quiz: [
        { question: 'Organel mana yang menangkap sinar matahari untuk fotosintesis?', options: ['Vakuola Sentral', 'Kloroplas', 'Dinding Sel', 'Nukleus'], correctIndex: 1 },
        { question: 'Saluran mikro apa yang menembus dinding sel tumbuhan untuk komunikasi?', options: ['Akson', 'Flagela', 'Plasmodesmata', 'Lisosom'], correctIndex: 2 },
        { question: 'Lapisan luar yang kaku pada sel tumbuhan terutama tersusun dari...', options: ['Lipid', 'Kitin', 'Protein', 'Selulosa'], correctIndex: 3 },
        { question: 'Apa fungsi utama dari Vakuola Sentral?', options: ['Menyimpan air & menjaga tekanan turgor', 'Menghasilkan sinyal listrik', 'Melakukan respirasi sel', 'Sintesis protein'], correctIndex: 0 },
        { question: 'Pigmen hijau apa di dalam kloroplas yang menyerap energi cahaya?', options: ['Hemoglobin', 'Klorofil', 'Karotenoid', 'Melanin'], correctIndex: 1 }
      ],
      organelles: {
        chloroplast: { name: 'Kloroplas', desc: 'Mengubah energi sinar matahari menjadi energi kimia via fotosintesis.', location: 'Daun dan jaringan hijau' },
        cellwall: { name: 'Dinding Sel', desc: 'Lapisan luar kaku yang memberikan kekuatan struktural dan perlindungan.', location: 'Batas terluar sel' },
        vacuole: { name: 'Vakuola Sentral', desc: 'Vakuola besar pengatur tekanan air dan kekakuan sel.', location: 'Tengah sitoplasma' }
      }
    }
  },
  {
    id: 'wbc',
    localImgUrl: '/cells/wbc.png',
    xrayImgUrl: '/cells/wbc-xray.png',
    organelleKeys: ['lysosome', 'membrane'],
    en: {
      name: 'White Blood Cell',
      type: 'Immune Cell',
      description: 'White blood cells are the cellular components of the immune system that identify, chase, and eliminate foreign threats.',
      funFact: 'They can actively migrate out of capillaries via diapedesis to attack infections directly.',
      microscopeDesc: 'Electron microscope profile displaying dense enzymatic vacuole defense clusters.',
      extendedNotes: 'Deep Research: Leukocytes act as autonomous defense machines. They leverage chemical signaling pathways to track pathogens through tissues via chemotaxis.',
      quiz: [
        { question: 'Which organelle acts as the cellular cleanup crew with enzymes?', options: ['Lysosome', 'Hemoglobin', 'Axon', 'Chloroplast'], correctIndex: 0 },
        { question: 'What active process do white blood cells use to engulf foreign pathogens?', options: ['Osmosis', 'Phagocytosis', 'Diffusion', 'Photosynthesis'], correctIndex: 1 },
        { question: 'White blood cells are an essential part of which human system?', options: ['Digestive System', 'Nervous System', 'Immune System', 'Respiratory System'], correctIndex: 2 },
        { question: 'The dynamic shape modification of a white blood cell is enabled by its flexible...', options: ['Plasma Membrane', 'Cell Wall', 'Hemoglobin Mesh', 'Chloroplast Shield'], correctIndex: 0 },
        { question: 'What is the process called when white blood cells migrate out of capillaries?', options: ['Mitosis', 'Chemotaxis', 'Diapedesis', 'Hemolysis'], correctIndex: 2 }
      ],
      organelles: {
        lysosome: { name: 'Lysosome', desc: 'Contains digestive enzymes to break down waste and engulfed pathogens.', location: 'Cytoplasm' },
        membrane: { name: 'Plasma Membrane', desc: 'Flexible barrier capable of morphing shape to engulf viruses.', location: 'Outer boundary' }
      }
    },
    id_lang: {
      name: 'Sel Darah Putih',
      type: 'Sel Imun',
      description: 'Sel darah putih adalah komponen selular dari sistem kekebalan tubuh yang mengidentifikasi dan mengeliminasi ancaman asing.',
      funFact: 'Mereka dapat bermigrasi aktif keluar dari kapiler melalui proses diapedesis untuk menyerang infeksi secara langsung.',
      microscopeDesc: 'Profil mikroskop elektron menampilkan kluster pertahanan vakuola enzimatik yang padat.',
      extendedNotes: 'Riset Mendalam: Leukosit bertindak sebagai mesin pertahanan otonom. Mereka memanfaatkan jalur pensinyalan kimia untuk melacak patogen melalui jaringan tubuh.',
      quiz: [
        { question: 'Organel mana yang bertindak sebagai kru pembersih limbah sel menggunakan enzim?', options: ['Lisosom', 'Hemoglobin', 'Akson', 'Kloroplas'], correctIndex: 0 },
        { question: 'Proses aktif apa yang digunakan sel darah putih untuk menelan patogen asing?', options: ['Osmosis', 'Fagositosis', 'Difusi', 'Fotosintesis'], correctIndex: 1 },
        { question: 'Sel darah putih merupakan bagian penting dari sistem apa pada manusia?', options: ['Sistem Pencernaan', 'Sistem Saraf', 'Sistem Imun', 'Sistem Pernapasan'], correctIndex: 2 },
        { question: 'Perubahan bentuk dinamis pada sel darah putih dimungkinkan oleh fleksibilitas dari...', options: ['Membran Plasma', 'Dinding Sel', 'Jaringan Hemoglobin', 'Kloroplas'], correctIndex: 0 },
        { question: 'Disebut apakah proses ketika sel darah putih bermigrasi keluar menembus kapiler?', options: ['Mitosis', 'Kemotaksis', 'Diapedesis', 'Hemolisis'], correctIndex: 2 }
      ],
      organelles: {
        lysosome: { name: 'Lisosom', desc: 'Berisi enzim pencernaan untuk menghancurkan limbah dan patogen.', location: 'Sitoplasma' },
        membrane: { name: 'Membran Plasma', desc: 'Penghalang fleksibel yang bisa berubah bentuk untuk menelan virus.', location: 'Batas terluar' }
      }
    }
  },
  {
    id: 'rbc',
    localImgUrl: '/cells/rbc.png',
    xrayImgUrl: '/cells/rbc-xray.png',
    organelleKeys: ['hemoglobin'],
    en: {
      name: 'Red Blood Cell',
      type: 'Oxygen Carrier Cell',
      description: 'Red blood cells, or erythrocytes, are highly specialized cells optimized to transport oxygen from lungs to all body tissues.',
      funFact: 'Mature human red blood cells lack a nucleus, giving them more space to pack oxygen-binding hemoglobin.',
      microscopeDesc: 'Biconcave disc shapes illuminated under polarized light micro-scanning.',
      extendedNotes: 'Deep Research: The biconcave architecture of erythrocytes maximizes surface-area-to-volume ratio, allowing instantaneous oxygen gas exchange.',
      quiz: [
        { question: 'What iron-rich protein complex allows red blood cells to bind oxygen?', options: ['Lysosome', 'Flagellum', 'Hemoglobin', 'Chloroplast'], correctIndex: 2 },
        { question: 'What unique shape characterizes mature human red blood cells?', options: ['Biconcave disc', 'Spherical sphere', 'Elongated cylinder', 'Star shape'], correctIndex: 0 },
        { question: 'Why do mature human red blood cells lack a nucleus?', options: ['To divide faster', 'To pack more hemoglobin', 'To save cellular energy', 'To look aesthetic'], correctIndex: 1 },
        { question: 'Where are red blood cells primarily produced in the human body?', options: ['Heart', 'Lungs', 'Bone Marrow', 'Brain'], correctIndex: 2 },
        { question: 'What is the alternative scientific term for red blood cells?', options: ['Leukocytes', 'Erythrocytes', 'Neurons', 'Prokaryotes'], correctIndex: 1 }
      ],
      organelles: {
        hemoglobin: { name: 'Hemoglobin', desc: 'Iron-rich protein complex that binds tightly to oxygen molecules.', location: 'Inside the entire cell volume' }
      }
    },
    id_lang: {
      name: 'Sel Darah Merah',
      type: 'Sel Pengangkut Oksigen',
      description: 'Sel darah merah, atau eritrosit, adalah sel terspesialisasi tinggi yang dioptimalkan untuk mengangkut oksigen dari paru-paru ke seluruh jaringan tubuh.',
      funFact: 'Sel darah merah manusia dewasa tidak memiliki inti sel, memberikan lebih banyak ruang untuk menampung hemoglobin pengikat oksigen.',
      microscopeDesc: 'Bentuk cakram bikonkaf yang diterangi di bawah pemindaian mikro cahaya terpolarisasi.',
      extendedNotes: 'Riset Mendalam: Arsitektur bikonkaf dari eritrosit memaksimalkan rasio luas permukaan terhadap volume, memungkinkan pertukaran gas oksigen secara instan.',
      quiz: [
        { question: 'Kompleks protein kaya zat besi apa yang memungkinkan sel darah merah mengikat oksigen?', options: ['Lisosom', 'Flagela', 'Hemoglobin', 'Kloroplas'], correctIndex: 2 },
        { question: 'Bentuk unik apa yang menjadi ciri khas sel darah merah manusia dewasa?', options: ['Cakram bikonkaf', 'Bulat sempurna', 'Silinder memanjang', 'Bentuk bintang'], correctIndex: 0 },
        { question: 'Mengapa sel darah merah manusia dewasa tidak memiliki inti sel?', options: ['Agar membelah lebih cepat', 'Untuk menampung hemoglobin lebih banyak', 'Untuk menghemat energi sel', 'Untuk menjaga bentuk luar'], correctIndex: 1 },
        { question: 'Di mana sel darah merah diproduksi terutama di dalam tubuh manusia?', options: ['Jantung', 'Paru-paru', 'Sumsum Tulang', 'Otak'], correctIndex: 2 },
        { question: 'Apa istilah ilmiah alternatif untuk sel darah merah?', options: ['Leukosit', 'Eritrosit', 'Neuron', 'Prokariot'], correctIndex: 1 }
      ],
      organelles: {
        hemoglobin: { name: 'Hemoglobin', desc: 'Kompleks protein kaya zat besi yang mengikat kuat molekul oksigen.', location: 'Di dalam seluruh volume sel' }
      }
    }
  },
  {
    id: 'neuron',
    localImgUrl: '/cells/neuron.png',
    xrayImgUrl: '/cells/neuron-xray.png',
    organelleKeys: ['axon', 'dendrite'],
    en: {
      name: 'Neuron',
      type: 'Nerve Cell',
      description: 'Neurons are highly specialized electrical cells responsible for transmitting long-range information signals across the brain.',
      funFact: 'A single human brain contains roughly 86 billion neurons forming trillions of connection routes.',
      microscopeDesc: 'High-resolution silver staining revealing delicate dendritic network architectures.',
      extendedNotes: 'Deep Research: Neurons operate via electrochemical polarization. The long axon acts as an isolated fiber transmission cable utilizing myelin sheaths.',
      quiz: [
        { question: 'Which part of the neuron transmits impulses AWAY from the cell body?', options: ['Dendrite', 'Axon', 'Nucleus', 'Lysosome'], correctIndex: 1 },
        { question: 'What branch-like structures receive incoming chemical signals from other neurons?', options: ['Axons', 'Myelin Sheaths', 'Dendrites', 'Flagella'], correctIndex: 2 },
        { question: 'Roughly how many neurons are present inside a single human brain?', options: ['1 million', '500 million', '10 billion', '86 billion'], correctIndex: 3 },
        { question: 'What substance insulates the axon to speed up signal transmission?', options: ['Cellulose', 'Myelin Sheath', 'Hemoglobin Complex', 'Chlorophyll Shield'], correctIndex: 1 },
        { question: 'The junction gap between two communicating nerve cells is called a...', options: ['Synapse', 'Plasmodesmata', 'Vacuole', 'Lysosome Node'], correctIndex: 0 }
      ],
      organelles: {
        axon: { name: 'Axon', desc: 'Long slender nerve fiber that conducts electrical impulses away from the cell body.', location: 'Elongated tail segment' },
        dendrite: { name: 'Dendrites', desc: 'Branch-like structures that receive incoming chemical signals from adjacent neurons.', location: 'Surrounding the cell body' }
      }
    },
    id_lang: {
      name: 'Neuron',
      type: 'Sel Saraf',
      description: 'Neuron adalah sel listrik yang sangat terspesialisasi, bertanggung jawab untuk mengirimkan sinyal informasi jarak jauh di otak.',
      funFact: 'Satu otak manusia berisi sekitar 86 miliar neuron yang membentuk triliunan jalur koneksi.',
      microscopeDesc: 'Pewarnaan perak resolusi tinggi mengungkapkan arsitektur jaringan dendritik yang halus.',
      extendedNotes: 'Riset Mendalam: Neuron beroperasi melalui polarisasi elektrokimia. Akson yang panjang bertindak sebagai kabel transmisi serat terisolasi yang menggunakan selubung mielin.',
      quiz: [
        { question: 'Bagian neuron mana yang menghantarkan impuls MENJAUHI badan sel?', options: ['Dendrit', 'Akson', 'Nukleus', 'Lisosom'], correctIndex: 1 },
        { question: 'Struktur mirip cabang pohon mana yang menerima sinyal kimia masuk dari neuron lain?', options: ['Akson', 'Selubung Mielin', 'Dendrit', 'Flagela'], correctIndex: 2 },
        { question: 'Kira-kira berapa jumlah neuron yang ada di dalam satu otak manusia?', options: ['1 juta', '500 juta', '10 miar', '86 miliar'], correctIndex: 3 },
        { question: 'Zat apa yang menyelimuti akson untuk mempercepat transmisi sinyal?', options: ['Selulosa', 'Selubung Mielin', 'Kompleks Hemoglobin', 'Klorofil'], correctIndex: 1 },
        { question: 'Celah penghubung komunikasi antara dua sel saraf disebut...', options: ['Sinapsis', 'Plasmodesmata', 'Vakuola', 'Nodus Lisosom'], correctIndex: 0 }
      ],
      organelles: {
        axon: { name: 'Akson', desc: 'Serabut saraf panjang tipis yang menghantarkan impuls listrik menjauhi badan sel.', location: 'Segmen ekor yang memanjang' },
        dendrite: { name: 'Dendrit', desc: 'Struktur mirip cabang pohon yang menerima sinyal kimia masuk dari neuron tetangga.', location: 'Di sekitar badan sel' }
      }
    }
  },
  {
    id: 'bacteria',
    localImgUrl: '/cells/bacteria.png',
    xrayImgUrl: '/cells/bacteria-xray.png',
    organelleKeys: ['flagellum', 'nucleoid'],
    en: {
      name: 'Bacterial Cell',
      type: 'Prokaryotic Cell',
      description: 'Bacteria are single-celled prokaryotic organisms lacking a membrane-bound nucleus, adapting to almost every environment on Earth.',
      funFact: 'Bacterial DNA floats freely in a concentrated region of the cytoplasm called the nucleoid.',
      microscopeDesc: 'Shadow-cast electron micrograph tracing helical motility flagella lines.',
      extendedNotes: 'Deep Research: Prokaryotic structural simplicity is the key to bacterial survival. Lacking internal organelle walls allows ultra-fast protein replication cycles.',
      quiz: [
        { question: 'Where is the bacterial DNA concentrated since it lacks a nucleus?', options: ['Mitochondria', 'Nucleoid', 'Flagellum', 'Golgi'], correctIndex: 1 },
        { question: 'What helical rotary structure provides swimming motility to the bacterial cell?', options: ['Axon', 'Dendrite', 'Flagellum', 'Plasmodesmata'], correctIndex: 2 },
        { question: 'Bacteria belong to which general evolutionary category?', options: ['Prokaryotic', 'Eukaryotic', 'Multicellular Tissue', 'Neural Network'], correctIndex: 0 },
        { question: 'Since bacteria lack mitochondria, their internal reactions occur freely in the...', options: ['Nucleus', 'Cell Wall', 'Cytoplasm', 'Central Vacuole'], correctIndex: 2 },
        { question: 'Bacterial DNA shape is typically structured as a...', options: ['Linear chromosome pair', 'Single circular chromosome', 'Triple helix string', 'Segmented star branch'], correctIndex: 1 }
      ],
      organelles: {
        flagellum: { name: 'Flagellum', desc: 'Helical rotary propeller providing swimming motility to push the cell.', location: 'Outer cell wall anchor' },
        nucleoid: { name: 'Nucleoid', desc: 'Irregularly-shaped open region containing the single circular bacterial chromosome.', location: 'Center of cytoplasm' }
      }
    },
    id_lang: {
      name: 'Sel Bakteri',
      type: 'Sel Prokariotik',
      description: 'Bakteri adalah organisme prokariotik bersel tunggal tanpa inti terikat membran, beradaptasi di hampir setiap lingkungan Bumi.',
      funFact: 'DNA bakteri mengapung bebas di wilayah sitoplasma yang terkonsentrasi yang disebut nukleoid.',
      microscopeDesc: 'Mikrograf elektron bayangan melacak garis flagela motilitas heliks.',
      extendedNotes: 'Riset Mendalam: Kesederhanaan struktural prokariotik adalah kunci kelangsungan hidup bakteri. Tidak adanya organel terikat membran memungkinkan siklus replikasi protein berjalan super cepat.',
      quiz: [
        { question: 'Di mana DNA bakteri terkonsentrasi karena tidak memiliki nukleus?', options: ['Mitokondria', 'Nukleoid', 'Flagela', 'Golgi'], correctIndex: 1 },
        { question: 'Struktur putar heliks apa yang menyediakan motilitas renang penggerak sel bakteri?', options: ['Akson', 'Dendrit', 'Flagela', 'Plasmodesmata'], correctIndex: 2 },
        { question: 'Bakteri termasuk ke dalam kategori evolusi umum mana?', options: ['Prokariotik', 'Eukariotik', 'Jaringan Multiseluler', 'Jaringan Saraf'], correctIndex: 0 },
        { question: 'Karena bakteri tidak memiliki mitokondria, reaksi internalnya terjadi bebas di...', options: ['Nukleus', 'Dinding Sel', 'Sitoplasma', 'Vakuola Sentral'], correctIndex: 2 },
        { question: 'Bentuk struktur DNA bakteri biasanya berupa...', options: ['Pasangan kromosom linier', 'Kromosom sirkular tunggal', 'Untai heliks tripel', 'Cabang bintang tersegmentasi'], correctIndex: 1 }
      ],
      organelles: {
        flagellum: { name: 'Flagela', desc: 'Baling-baling putar heliks penyedia motilitas renang penggerak sel.', location: 'Jangkar luar dinding sel' },
        nucleoid: { name: 'Nukleoid', desc: 'Wilayah terbuka berbentuk tidak beraturan berisi kromosom sirkular bakteri.', location: 'Tengah sitoplasma' }
      }
    }
  }
];

export default function CellArchitectureStudio() {
  const [activeTab, setActiveTab] = useState<'gallery' | 'library' | 'settings'>('gallery');
  const [librarySubTab, setLibrarySubTab] = useState<'journal' | 'quiz'>('journal');
  const [selectedCell, setSelectedCell] = useState<Cell>(CELL_DATABASE[0]);
  const [activeOrganelleKey, setActiveOrganelleKey] = useState<string>(CELL_DATABASE[0].organelleKeys[0]);
  const [lang, setLang] = useState<'en' | 'id_lang'>('en');
  const [rotation, setRotation] = useState(0);
  const [isRotating, setIsRotating] = useState(true);
  const [isXrayMode, setIsXrayMode] = useState(false);
  const [rotationSpeed, setRotationSpeed] = useState<number>(0.5);

  // BARU: State Pengendali Tema Lab Siang/Malam (Default: Light Mode)
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  const [activeQuestions, setActiveQuestions] = useState<QuizQuestion[]>([]);
  const [quizAnswers, setQuizAnswers] = useState<{[key: number]: number}>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  useEffect(() => {
    if (!isRotating) return;
    const interval = setInterval(() => {
      setRotation((prev) => (prev + rotationSpeed) % 360);
    }, 25);
    return () => clearInterval(interval);
  }, [isRotating, rotationSpeed]);

  const generateRandomQuestions = (cellData: Cell, currentLang: 'en' | 'id_lang') => {
    const fullBank = currentLang === 'en' ? cellData.en.quiz : cellData.id_lang.quiz;
    if (!fullBank || fullBank.length === 0) return [];
    
    const shuffled = [...fullBank];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled.slice(0, 3);
  };

  useEffect(() => {
    setActiveOrganelleKey(selectedCell.organelleKeys[0]);
    setActiveQuestions(generateRandomQuestions(selectedCell, lang));
    setQuizAnswers({});
    setQuizSubmitted(false);
    setQuizScore(0);
  }, [selectedCell, lang]);

  const currentCell = lang === 'en' ? selectedCell.en : selectedCell.id_lang;
  const currentOrganelle = currentCell.organelles[activeOrganelleKey] || { name: 'N/A', desc: 'N/A', location: 'N/A' };
  const displayImgUrl = isXrayMode ? selectedCell.xrayImgUrl : selectedCell.localImgUrl;

  const handleSelectOption = (questionIndex: number, optionIndex: number) => {
    if (quizSubmitted) return;
    setQuizAnswers(prev => ({ ...prev, [questionIndex]: optionIndex }));
  };

  const handleSubmitQuiz = () => {
    let score = 0;
    activeQuestions.forEach((q, idx) => {
      if (quizAnswers[idx] === q.correctIndex) {
        score++;
      }
    });
    setQuizScore(score);
    setQuizSubmitted(true);
  };

  const handleResetQuiz = () => {
    setActiveQuestions(generateRandomQuestions(selectedCell, lang));
    setQuizAnswers({});
    setQuizSubmitted(false);
    setQuizScore(0);
  };

  // Dinamisasi kode warna berdasarkan status isDarkMode
  const bgOuter = isDarkMode ? '#0B0F19' : '#EDF4F8';
  const textMain = isDarkMode ? '#F8FAFC' : '#2C3E50';
  const textSub = isDarkMode ? '#94A3B8' : '#64748B';
  const bgCard = isDarkMode ? '#131C2E' : '#F8FAFC';
  const borderMain = isDarkMode ? '#1E293B' : '#E2E8F0';
  const headerBorder = isDarkMode ? '#1E293B' : '#D6E4ED';
  const sidebarSelectedBg = isDarkMode ? '#1E293B' : '#D6E4ED';

  return (
    <div style={{ 
      backgroundColor: bgOuter, 
      color: textMain, 
      minHeight: '100vh', 
      width: '100vw', 
      margin: 0, 
      padding: 0, 
      overflowX: 'hidden', 
      fontFamily: 'sans-serif', 
      boxSizing: 'border-box',
      transition: 'background-color 0.3s, color 0.3s'
    }}>
      
      {/* HEADER SECTION */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 2rem', borderBottom: `1px solid ${headerBorder}`, background: bgOuter, position: 'sticky', top: 0, zIndex: 10, transition: 'background-color 0.3s, border-color 0.3s' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '2rem', fontWeight: 'bold', fontFamily: 'serif', color: isDarkMode ? '#FFF' : '#1E293B' }}>
            Cell Architecture Studio <span style={{ fontSize: '1rem', fontStyle: 'italic', fontWeight: 'normal', color: textSub }}>{lang === 'en' ? 'Explore life at the microscopic level ✦' : 'Jelajahi kehidupan di tingkat mikroskopis ✦'}</span>
          </h1>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <nav style={{ display: 'flex', gap: '1.5rem', fontSize: '0.9rem', fontWeight: '600', color: textSub }}>
            <span onClick={() => setActiveTab('gallery')} style={{ cursor: 'pointer', color: activeTab === 'gallery' ? (isDarkMode ? '#38BDF8' : '#1E293B') : textSub, borderBottom: activeTab === 'gallery' ? `2px solid ${isDarkMode ? '#38BDF8' : '#1E293B'}` : 'none', paddingBottom: '4px' }}>Gallery</span>
            <span onClick={() => setActiveTab('library')} style={{ cursor: 'pointer', color: activeTab === 'library' ? (isDarkMode ? '#38BDF8' : '#1E293B') : textSub, borderBottom: activeTab === 'library' ? `2px solid ${isDarkMode ? '#38BDF8' : '#1E293B'}` : 'none', paddingBottom: '4px' }}>Library & Quiz</span>
            <span onClick={() => setActiveTab('settings')} style={{ cursor: 'pointer', color: activeTab === 'settings' ? (isDarkMode ? '#38BDF8' : '#1E293B') : textSub, borderBottom: activeTab === 'settings' ? `2px solid ${isDarkMode ? '#38BDF8' : '#1E293B'}` : 'none', paddingBottom: '4px' }}>Settings</span>
          </nav>
          
          {/* BARU: SAKELAR LIGHT / DARK MODE LAB */}
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)} 
            style={{ 
              background: isDarkMode ? '#1E293B' : '#FAF6EE', 
              color: isDarkMode ? '#F59E0B' : '#475569',
              border: `1px solid ${borderMain}`, 
              borderRadius: '8px', 
              padding: '0.4rem 0.7rem', 
              cursor: 'pointer', 
              fontSize: '1rem',
              display: 'flex',
              alignItems: 'center',
              boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
              transition: 'all 0.2s'
            }}
            title={isDarkMode ? "Switch to Light Lab" : "Switch to Dark Lab"}
          >
            {isDarkMode ? '☀️' : '🌙'}
          </button>

          <div style={{ background: isDarkMode ? '#1E293B' : '#F8FAFC', padding: '0.25rem', borderRadius: '8px', border: `1px solid ${borderMain}`, display: 'flex', gap: '0.25rem' }}>
            <button onClick={() => setLang('en')} style={{ border: 'none', background: lang === 'en' ? (isDarkMode ? '#38BDF8' : '#1E293B') : 'transparent', color: lang === 'en' ? (isDarkMode ? '#0F172A' : '#FFF') : textSub, padding: '0.35rem 0.6rem', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '0.75rem' }}>EN</button>
            <button onClick={() => setLang('id_lang')} style={{ border: 'none', background: lang === 'id_lang' ? (isDarkMode ? '#38BDF8' : '#1E293B') : 'transparent', color: lang === 'id_lang' ? (isDarkMode ? '#0F172A' : '#FFF') : textSub, padding: '0.35rem 0.6rem', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '0.75rem' }}>ID</button>
          </div>
        </div>
      </header>

      {/* CORE WORKSPACE */}
      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '1.5rem', alignItems: 'start', padding: '2rem' }}>
        
        {/* SIDEBAR DIRECTORY */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ background: bgCard, borderRadius: '14px', padding: '1.25rem', border: `1px solid ${borderMain}`, transition: 'background-color 0.3s' }}>
            <h3 style={{ margin: '0 0 1rem 0', fontSize: '0.85rem', letterSpacing: '1px', textTransform: 'uppercase', color: textSub, fontWeight: 'bold' }}>
              🧪 {lang === 'en' ? 'CELL DIRECTORY' : 'DIREKTORI SEL'}
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {CELL_DATABASE.map((cell) => {
                const isSelected = cell.id === selectedCell.id;
                const cellText = lang === 'en' ? cell.en : cell.id_lang;
                return (
                  <div 
                    key={cell.id}
                    onClick={() => setSelectedCell(cell)}
                    style={{ 
                      padding: '0.85rem 1rem', 
                      borderRadius: '10px', 
                      cursor: 'pointer', 
                      background: isSelected ? sidebarSelectedBg : 'transparent',
                      border: isSelected ? `1px solid ${isDarkMode ? '#38BDF8' : '#B9D1E1'}` : `1px solid ${isDarkMode ? 'rgba(255,255,255,0.05)' : 'transparent'}`,
                      transition: 'all 0.2s'
                    }}
                  >
                    <div style={{ fontWeight: 'bold', fontSize: '0.95rem', color: isSelected ? (isDarkMode ? '#38BDF8' : '#1E293B') : (isDarkMode ? '#F1F5F9' : '#2C3E50') }}>{cellText.name}</div>
                    <div style={{ fontSize: '0.75rem', color: textSub, marginTop: '0.2rem' }}>{cellText.type}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </aside>

        {/* WORKSPACE CONTENT LAYOUT */}
        <div style={{ width: '100%' }}>
          
          {/* TAB 1: GALLERY HUB */}
          {activeTab === 'gallery' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '1.5rem', alignItems: 'start' }}>
              
              {/* KOTAK ANIMASI UTAMA: Tetap Krem saat OFF / Gelap Lab saat ON */}
              <main style={{ 
                background: isXrayMode ? '#151D2A' : '#FAF6EE', 
                borderRadius: '18px', 
                padding: '1.75rem', 
                border: isXrayMode ? '1px solid #38BDF8' : '1px solid #E6DCC8', 
                display: 'flex', 
                flexDirection: 'column', 
                height: '540px', 
                justifyContent: 'space-between',
                boxShadow: '0 4px 12px rgba(0,0,0,0.02)',
                transition: 'background-color 0.3s, border-color 0.3s'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h2 style={{ margin: 0, fontSize: '2.4rem', fontWeight: 'normal', fontFamily: 'serif', color: isXrayMode ? '#E0E6ED' : '#2C271E' }}>{currentCell.name}</h2>
                    <p style={{ margin: '0.25rem 0 0 0', fontStyle: 'italic', color: isXrayMode ? '#8492A6' : '#7C7360' }}>{currentCell.type}</p>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button onClick={() => setIsXrayMode(!isXrayMode)} style={{ background: isXrayMode ? '#38BDF8' : '#FAF6EE', color: isXrayMode ? '#0F172A' : '#2C271E', border: '1px solid #2C271E', padding: '0.4rem 0.8rem', borderRadius: '6px', cursor: 'pointer', fontSize: '0.75rem', fontWeight: 'bold' }}>{isXrayMode ? '⚡ X-RAY: ON' : '📷 X-RAY: OFF'}</button>
                    <button onClick={() => setIsRotating(!isRotating)} style={{ background: isXrayMode ? '#334155' : '#2C271E', color: 'white', border: 'none', padding: '0.4rem 0.8rem', borderRadius: '6px', cursor: 'pointer', fontSize: '0.75rem', fontWeight: 'bold' }}>{isRotating ? '⏸ PAUSE' : '▶ RESUME'}</button>
                  </div>
                </div>
                
                <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ transform: `rotate(${rotation}deg)`, display: 'flex', justifyContent: 'center', alignItems: 'center', width: '260px', height: '260px', filter: isXrayMode ? 'drop-shadow(0 0 15px rgba(56, 189, 248, 0.4))' : 'none' }}>
                    <img src={displayImgUrl} alt={currentCell.name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                    {selectedCell.organelleKeys.map((key) => {
                      const isActive = key === activeOrganelleKey;
                      return (
                        <button key={key} onClick={() => setActiveOrganelleKey(key)} style={{ padding: '0.4rem 0.8rem', borderRadius: '20px', border: isActive ? (isXrayMode ? '1px solid #38BDF8' : '1px solid #2C271E') : '1px solid #CFC4AD', background: isActive ? (isXrayMode ? '#38BDF8' : '#2C271E') : (isXrayMode ? '#1E293B' : '#FAF6EE'), color: isActive ? (isXrayMode ? '#0F172A' : '#FAF6EE') : (isXrayMode ? '#8492A6' : '#5A5243'), fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer' }}>🔍 {currentCell.organelles[key]?.name}</button>
                      );
                    })}
                  </div>
                </div>
                <div style={{ borderTop: isXrayMode ? '1px solid #2B3B52' : '1px solid #E6DCC8', paddingTop: '0.85rem', fontSize: '0.8rem', color: isXrayMode ? '#8492A6' : '#7C7360', fontWeight: 'bold' }}>🔬 {currentCell.microscopeDesc}</div>
              </main>

              {/* PANEL INFORMASI SAMPING */}
              <aside style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ background: isDarkMode ? '#131C2E' : '#EAE3D5', borderRadius: '14px', padding: '1.5rem', border: `1px solid ${isDarkMode ? '#1E293B' : '#DCD4C4'}` }}>
                  <h3 style={{ margin: '0 0 0.85rem 0', fontSize: '0.8rem', letterSpacing: '0.5px', textTransform: 'uppercase', color: isDarkMode ? '#38BDF8' : '#6A6250', fontWeight: 'bold' }}>{lang === 'en' ? 'DYNAMIC ORGANELLE DETAILS' : 'DETAIL ORGANEL INTERAKTIF'}</h3>
                  <div style={{ fontSize: '1.6rem', fontFamily: 'serif', color: isDarkMode ? '#FFF' : '#2C271E' }}>{currentOrganelle.name}</div>
                  <div style={{ fontSize: '0.85rem', color: isDarkMode ? '#94A3B8' : '#5A5243', marginTop: '0.5rem', lineHeight: '1.4' }}>{currentOrganelle.desc}</div>
                  <table style={{ width: '100%', fontSize: '0.85rem', borderCollapse: 'collapse', marginTop: '1.25rem' }}>
                    <tbody>
                      <tr style={{ borderTop: `1px solid ${isDarkMode ? '#1E293B' : '#CFC4AD'}` }}>
                        <td style={{ padding: '0.6rem 0', color: isDarkMode ? '#64748B' : '#6A6250' }}>{lang === 'en' ? 'Location Domain' : 'Domain Lokasi'}</td>
                        <td style={{ padding: '0.6rem 0', textAlign: 'right', fontWeight: 'bold', color: isDarkMode ? '#FFF' : '#2C271E' }}>{currentOrganelle.location}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ background: bgCard, borderRadius: '14px', padding: '1.5rem', border: `1px solid ${borderMain}` }}>
                  <h3 style={{ margin: '0 0 0.75rem 0', fontSize: '0.85rem', textTransform: 'uppercase', color: textSub, fontWeight: 'bold' }}>{lang === 'en' ? 'BIOLOGICAL NOTES' : 'CATATAN BIOLOGI'}</h3>
                  <p style={{ margin: 0, fontSize: '0.85rem', lineHeight: '1.5', color: isDarkMode ? '#E2E8F0' : '#4A453A' }}>{currentCell.description}</p>
                </div>
              </aside>
            </div>
          )}

          {/* TAB 2: LIBRARY & RANDOM QUIZ HUB */}
          {activeTab === 'library' && (
            <div style={{ background: bgCard, borderRadius: '18px', padding: '2rem', border: `1px solid ${borderMain}`, minHeight: '480px' }}>
              <div style={{ display: 'flex', gap: '1rem', borderBottom: `1px solid ${borderMain}`, paddingBottom: '0.75rem', marginBottom: '1.5rem' }}>
                <button onClick={() => setLibrarySubTab('journal')} style={{ background: librarySubTab === 'journal' ? (isDarkMode ? '#38BDF8' : '#2C271E') : 'transparent', color: librarySubTab === 'journal' ? (isDarkMode ? '#0F172A' : '#FFF') : textSub, border: 'none', padding: '0.4rem 0.8rem', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '0.8rem' }}>
                  📄 {lang === 'en' ? 'Research Journal' : 'Jurnal Riset'}
                </button>
                <button onClick={() => setLibrarySubTab('quiz')} style={{ background: librarySubTab === 'quiz' ? (isDarkMode ? '#38BDF8' : '#2C271E') : 'transparent', color: librarySubTab === 'quiz' ? (isDarkMode ? '#0F172A' : '#FFF') : textSub, border: 'none', padding: '0.4rem 0.8rem', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '0.8rem' }}>
                  📝 {lang === 'en' ? 'Take Lab Quiz' : 'Mulai Kuis Lab'}
                </button>
              </div>

              {librarySubTab === 'journal' && (
                <div>
                  <h2 style={{ margin: '0 0 0.5rem 0', fontSize: '2rem', fontFamily: 'serif', color: isDarkMode ? '#FFF' : '#2C271E' }}>{currentCell.name} Reference File</h2>
                  <p style={{ fontSize: '1.05rem', lineHeight: '1.6', color: isDarkMode ? '#94A3B8' : '#3A352A', fontFamily: 'serif', fontStyle: 'italic', marginBottom: '1.5rem' }}>"{currentCell.description}"</p>
                  <div style={{ background: isDarkMode ? '#1E293B' : '#EAE3D5', padding: '1.25rem', borderRadius: '10px', borderLeft: `5px solid ${isDarkMode ? '#38BDF8' : '#2C271E'}` }}>
                    <h4 style={{ margin: '0 0 0.5rem 0', color: isDarkMode ? '#38BDF8' : '#2C271E', fontSize: '0.9rem', fontWeight: 'bold', textTransform: 'uppercase' }}>Structure Analysis & Evolution</h4>
                    <p style={{ margin: 0, fontSize: '0.95rem', lineHeight: '1.6', color: isDarkMode ? '#E2E8F0' : '#4A453A' }}>{currentCell.extendedNotes}</p>
                  </div>
                </div>
              )}

              {librarySubTab === 'quiz' && (
                <div>
                  <h2 style={{ margin: '0 0 0.25rem 0', fontSize: '1.8rem', fontFamily: 'serif', color: isDarkMode ? '#FFF' : '#2C271E' }}>🛡️ {lang === 'en' ? 'Randomized Competency Test' : 'Uji Kompetensi Seluler'}</h2>
                  <p style={{ margin: '0 0 1.5rem 0', fontSize: '0.8rem', color: textSub }}>
                    {lang === 'en' ? 'Answering 3 randomly generated matrix challenges out of our lab question database.' : 'Menjawab 3 tantangan soal acak yang diambil dari pangkalan data laboratorium.'}
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {activeQuestions.map((q, qIdx) => (
                      <div key={qIdx} style={{ background: isDarkMode ? '#1E293B' : 'rgba(255,255,255,0.5)', padding: '1.25rem', borderRadius: '10px', border: `1px solid ${borderMain}` }}>
                        <div style={{ fontWeight: 'bold', fontSize: '0.95rem', color: isDarkMode ? '#FFF' : '#2C271E', marginBottom: '0.75rem' }}>
                          {qIdx + 1}. {q.question}
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                          {q.options.map((opt, oIdx) => {
                            const isSelected = quizAnswers[qIdx] === oIdx;
                            let btnBg = isSelected ? (isDarkMode ? '#38BDF8' : '#2C271E') : (isDarkMode ? '#131C2E' : '#FAF6EE');
                            let btnColor = isSelected ? (isDarkMode ? '#0F172A' : '#FFF') : textMain;

                            if (quizSubmitted) {
                              if (oIdx === q.correctIndex) {
                                btnBg = '#10B981';
                                btnColor = '#FFF';
                              } else if (isSelected && quizAnswers[qIdx] !== q.correctIndex) {
                                btnBg = '#EF4444';
                                btnColor = '#FFF';
                              }
                            }

                            return (
                              <button
                                key={oIdx}
                                onClick={() => handleSelectOption(qIdx, oIdx)}
                                style={{
                                  padding: '0.6rem 1rem',
                                  borderRadius: '6px',
                                  border: `1px solid ${borderMain}`,
                                  background: btnBg,
                                  color: btnColor,
                                  textAlign: 'left',
                                  fontSize: '0.85rem',
                                  cursor: quizSubmitted ? 'not-allowed' : 'pointer'
                                }}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', gap: '1rem', borderTop: `1px solid ${borderMain}`, paddingTop: '1.25rem' }}>
                    {!quizSubmitted ? (
                      <button
                        onClick={handleSubmitQuiz}
                        disabled={Object.keys(quizAnswers).length !== activeQuestions.length}
                        style={{
                          background: Object.keys(quizAnswers).length === activeQuestions.length ? (isDarkMode ? '#38BDF8' : '#2C271E') : (isDarkMode ? '#1E293B' : '#CFC4AD'),
                          color: Object.keys(quizAnswers).length === activeQuestions.length ? (isDarkMode ? '#0F172A' : '#FFF') : textSub,
                          border: 'none',
                          padding: '0.6rem 1.5rem',
                          borderRadius: '6px',
                          fontWeight: 'bold',
                          cursor: Object.keys(quizAnswers).length === activeQuestions.length ? 'pointer' : 'not-allowed'
                        }}
                      >
                        {lang === 'en' ? 'SUBMIT ANSWERS' : 'KIRIM JAWABAN'}
                      </button>
                    ) : (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', width: '100%', justifyContent: 'space-between' }}>
                        <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: isDarkMode ? '#FFF' : '#2C271E' }}>
                          🎯 {lang === 'en' ? 'Final Score:' : 'Skor Akhir:'} <span style={{ color: '#10B981', fontSize: '1.3rem' }}>{quizScore}</span> / {activeQuestions.length}
                        </div>
                        <button onClick={handleResetQuiz} style={{ background: 'transparent', border: `1px solid ${isDarkMode ? '#38BDF8' : '#2C271E'}`, color: isDarkMode ? '#38BDF8' : '#2C271E', padding: '0.5rem 1rem', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>
                          🔄 {lang === 'en' ? 'Reshuffle & Retry' : 'Acak & Ulangi Kuis'}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: SETTINGS CONTROL */}
          {activeTab === 'settings' && (
            <div style={{ background: bgCard, borderRadius: '18px', padding: '2.5rem', border: `1px solid ${borderMain}`, maxWidth: '600px' }}>
              <h2 style={{ margin: '0 0 1.5rem 0', fontSize: '1.8rem', fontFamily: 'serif', color: isDarkMode ? '#FFF' : '#2C271E' }}>🛠️ Laboratory Control Desk</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div>
                  <label style={{ fontWeight: 'bold', fontSize: '0.9rem', color: isDarkMode ? '#38BDF8' : '#2C271E', display: 'block', marginBottom: '0.5rem' }}>🔄 CELL ROTATION VELOCITY</label>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {[{ label: 'SLOW (0.2x)', val: 0.2 }, { label: 'NORMAL (1.0x)', val: 0.5 }, { label: 'FAST (2.5x)', val: 1.2 }].map((speedBtn) => (
                      <button key={speedBtn.val} onClick={() => setRotationSpeed(speedBtn.val)} style={{ padding: '0.6rem 1rem', borderRadius: '8px', border: rotationSpeed === speedBtn.val ? `1px solid ${isDarkMode ? '#38BDF8' : '#2C271E'}` : `1px solid ${borderMain}`, background: rotationSpeed === speedBtn.val ? (isDarkMode ? '#38BDF8' : '#2C271E') : (isDarkMode ? '#131C2E' : '#FAF6EE'), color: rotationSpeed === speedBtn.val ? (isDarkMode ? '#0F172A' : '#FFF') : textMain, fontWeight: 'bold', fontSize: '0.8rem', cursor: 'pointer' }}>{speedBtn.label}</button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
