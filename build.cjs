const fs=require('fs');fs.mkdirSync('dist',{recursive:true});fs.copyFileSync('index.html','dist/index.html')
for(let f of ['tesseract.js/dist/tesseract.min.js','tesseract.js/dist/worker.min.js','tesseract.js-core/tesseract-core-lstm.wasm.js','@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz'])fs.copyFileSync('node_modules/'+f,'dist/'+f.split('/').pop())

fs.copyFileSync('model.js','dist/model.js')
