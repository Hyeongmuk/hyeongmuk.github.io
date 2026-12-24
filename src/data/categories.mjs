export const noteCategories = [
 { id:'condensed', title:'Condensed Matter Physics', summary:'Quantum spin chains, topology, and many-body physics.' },
 { id:'quantum-information', title:'Quantum Information', summary:'Quantum error-correcting codes and their algebraic structure.' },
 { id:'qft', title:'Quantum Field Theory', summary:'Quantization and the geometric language of fields.' },
 { id:'string', title:'String Theory', summary:'Worldsheet quantization of strings and dualities.' },
 { id:'mathematics', title:'Mathematics', summary:'Algebra, geometry, and categorical viewpoints.' },
];
export const publicationCategories = [
 { id:'quantum-geometry', title:'Quantum Geometry' },
 { id:'band-topology', title:'Band Topology' },
 { id:'many-body-physics', title:'Many-Body Physics' },
];
export const slugArea = (area) => area?.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'') || 'other';
export const noteCategoryLabel = (id) => noteCategories.find(x=>x.id===id)?.title || id;
