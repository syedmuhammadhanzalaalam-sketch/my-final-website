import { useState, useEffect } from 'react';
import { Wand2, Sparkles, Loader2, Check, ArrowRight, XCircle, Image as ImageIcon } from 'lucide-react';
import { Reveal } from './Reveal';
import { Blueprint } from '@/types';

export const AIStudio = () => {
  const [prompt, setPrompt] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [blueprint, setBlueprint] = useState<Blueprint | null>(null);
  const [referenceFile, setReferenceFile] = useState<File | null>(null);
  const [referencePreview, setReferencePreview] = useState<string | null>(null);
  const [isUploadingReference, setIsUploadingReference] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const phoneNumber = "923206235452";

  useEffect(() => {
    if (!referenceFile) {
      if (referencePreview) {
        URL.revokeObjectURL(referencePreview);
      }
      setReferencePreview(null);
      return;
    }

    const objectUrl = URL.createObjectURL(referenceFile);
    setReferencePreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [referenceFile]);

  const handleReferenceChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Please upload an image file (jpg, png, webp).');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setUploadError('Image must be under 5MB.');
      return;
    }
    setReferenceFile(file);
    setUploadError(null);
  };

  const removeReference = () => {
    setReferenceFile(null);
    setReferencePreview(null);
    setUploadError(null);
  };

  const uploadReferenceImage = async (): Promise<string | null> => {
    if (!referenceFile) return null;
    const formData = new FormData();
    formData.append('reqtype', 'fileupload');
    formData.append('time', '72h');
    formData.append('fileToUpload', referenceFile);

    const uploadUrl = 'https://litterbox.catbox.moe/resources/internals/api.php';
    
    try {
      const response = await fetch(uploadUrl, {
        method: 'POST',
        body: formData,
      });
      const text = await response.text();
      if (response.ok && text.startsWith('https://')) {
        return text.trim();
      }
      throw new Error(text || 'Upload failed');
    } catch {
      throw new Error('Image upload failed. Try again.');
    }
  };

  const generateBlueprint = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    setIsAnalyzing(true);
    setBlueprint(null);
    const text = prompt.toLowerCase();
    let detectedArchitecture = "Custom Bespoke Form";
    if (text.includes('acrylic')) detectedArchitecture = "Structured ACRYLIC";
    else if (text.includes('crystal')) detectedArchitecture = "Evening CRYSTAL";
    else if (text.includes('gajra bracelet')) detectedArchitecture = "GAJRA BRACELET Configuration";
    else if (text.includes('shoulder')) detectedArchitecture = "Shoulder Bag";
    else if (text.includes('jewelry box')) detectedArchitecture = "JEWELRY BOX Silhouette";
    else if (text.includes('potli')) detectedArchitecture = "Traditional Potli";
    else if (text.includes('mini')) detectedArchitecture = "Miniature Bag";
    else if (text.includes('handbag')) detectedArchitecture = "Top Handle Bag";

    const detectedMaterials: string[] = [];
    if (text.includes('pearl')) detectedMaterials.push('Ethical Pearls');
    if (text.includes('crystal') || text.includes('diamond')) detectedMaterials.push('Swarovski Elements');
    if (text.includes('gold')) detectedMaterials.push('18k Gold Plated Hardware');
    if (text.includes('silver')) detectedMaterials.push('Sterling Silver Accents');
    if (text.includes('acrylic') || text.includes('clear')) detectedMaterials.push('Lucite/Acrylic Structure');
    if (text.includes('velvet')) detectedMaterials.push('Plush Velvet Lining');
    if (detectedMaterials.length === 0) detectedMaterials.push('Premium Beads (To Be Selected)');

    setTimeout(() => {
      setIsAnalyzing(false);
      setBlueprint({
        id: `DES-${Math.floor(Math.random() * 10000)}`,
        materials: detectedMaterials,
        hours: Math.floor(20 + Math.random() * 30),
        weight: "0.4kg - 0.8kg",
        type: detectedArchitecture,
      });
    }, 3000);
  };

  const handleWhatsAppOrder = async () => {
    if (!blueprint) return;
    let referenceLink = '';
    if (referenceFile) {
      try {
        setIsUploadingReference(true);
        setUploadError(null);
        referenceLink = await uploadReferenceImage() || '';
      } catch (error) {
        console.error(error);
        setUploadError('Unable to upload reference photo. Please try again.');
        setIsUploadingReference(false);
        return;
      }
    }
    setIsUploadingReference(false);
    const message = `*New Custom Order*🧵\n---------------------------\n*Ref ID:* ${blueprint.id}\n\n*CLIENT VISION (INPUT):*\n"${prompt}"\n\n*AI Generated Specs:*\n• Style: ${blueprint.type}\n• Materials: ${blueprint.materials.join(', ')}\n• Est. Time: ${blueprint.hours} Hours${referenceLink ? `\n• Reference Image: ${referenceLink}` : ''}\n\n---------------------------\nI am interested in this design. Please provide a quote.`.trim();
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="bg-gray-950 py-24 relative overflow-hidden min-h-[850px] flex items-center text-gray-100">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-600/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[100px]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        <Reveal delay={0}>
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 border border-amber-600/30 rounded-full px-4 py-1 mb-4 backdrop-blur-md">
              <Sparkles size={14} className="text-amber-500 animate-pulse" />
              <span className="text-xs font-mono uppercase tracking-widest text-amber-500">Bead Textile Architecture Engine</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-extrabold text-white mb-4">Design Your Legacy</h2>
            <p className="text-stone-400 max-w-2xl mx-auto text-lg">Detail your design parameters. Bead Textile will architect a technical blueprint and material specification list for our artisans.</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-stretch">
          
          <div className="lg:col-span-2 flex flex-col justify-center">
            <Reveal delay={200}>
              <div className="bg-gray-800/70 backdrop-blur-xl border border-gray-700 p-8 rounded-2xl shadow-2xl relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-600/50 to-transparent opacity-20 group-hover:opacity-40 transition duration-500 rounded-2xl blur-lg" />
                
                <form onSubmit={generateBlueprint} className="relative z-10 space-y-6">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-white border-b border-gray-700/50 pb-2 mb-4">STEP 1: DESIGN INPUT</h4>

                  <Reveal delay={300}>
                    <div>
                      <label className="block text-xs font-bold text-amber-500 uppercase tracking-widest mb-3">DESIGN SPECIFICATION</label>
                      <textarea 
                        rows={6} 
                        className="w-full p-4 bg-gray-900/50 border border-gray-700 rounded-xl focus:ring-1 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all font-serif text-gray-100 placeholder-stone-400 resize-none text-lg leading-relaxed shadow-inner" 
                        placeholder="e.g., An ethereal white pearl potli bag with a drawstring closure, gold chain strap, and CRYSTAL accents..." 
                        value={prompt} 
                        onChange={(e) => setPrompt(e.target.value)} 
                      />
                    </div>
                  </Reveal>
                  
                  <Reveal delay={400}>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.4em] text-stone-500">REFERENCE PHOTO (OPTIONAL)</p>
                          <p className="text-xs text-stone-400 mt-1">Attach the bag inspiration so our team sees your exact vision.</p>
                        </div>
                        {referenceFile && (
                          <button type="button" onClick={removeReference} className="text-xs text-red-400 hover:text-red-200 flex items-center">
                            <XCircle size={14} className="mr-1" /> Remove
                          </button>
                        )}
                      </div>
                      <div>
                        <input id="reference-upload" type="file" accept="image/*" className="hidden" onChange={handleReferenceChange} />
                        <label htmlFor="reference-upload" className="flex items-center justify-center border border-dashed border-gray-600 rounded-xl py-4 px-4 text-sm text-stone-300 cursor-pointer hover:border-amber-500 hover:text-white transition">
                          <ImageIcon size={18} className="mr-2" /> {referenceFile ? 'Change reference photo' : 'Upload reference photo'}
                        </label>
                        {uploadError && <p className="text-xs text-red-400 mt-2">{uploadError}</p>}
                        {referencePreview && (
                          <div className="mt-3 rounded-xl overflow-hidden border border-gray-700 shadow-xl">
                            <img src={referencePreview} alt="Reference preview" className="w-full h-48 object-cover" />
                          </div>
                        )}
                      </div>
                    </div>
                  </Reveal>
                  
                  <Reveal delay={500}>
                    <button 
                      type="submit" 
                      disabled={isAnalyzing || !prompt.trim()} 
                      className="w-full py-5 bg-gradient-to-r from-amber-700 to-amber-600 text-white font-extrabold uppercase tracking-widest rounded-xl hover:from-amber-600 hover:to-amber-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shadow-lg"
                    >
                      {isAnalyzing ? <><Loader2 className="animate-spin mr-3" size={20} /><span>ARCHITECTING...</span></> : <><Wand2 className="mr-3" size={20} /><span>GENERATE BLUEPRINT</span></>}
                    </button>
                  </Reveal>
                </form>
              </div>
            </Reveal>
          </div>
          
          <div className="lg:col-span-3">
            <Reveal delay={300} className="h-full">
              <div className="h-full min-h-[500px] bg-gray-900 border border-gray-800 rounded-2xl relative overflow-hidden flex flex-col items-center justify-center shadow-2xl">
                
                {!blueprint && !isAnalyzing && (
                  <div className="text-center opacity-40 animate-pulse">
                    <div className="w-24 h-24 border-2 border-dashed border-gray-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Wand2 size={40} className="text-amber-500" />
                    </div>
                    <p className="font-mono uppercase tracking-widest text-sm">STEP 2: PROCESSING</p>
                    <p className="text-xs text-stone-500 mt-1">Awaiting Your Customization</p>
                  </div>
                )}
                
                {isAnalyzing && (
                  <div className="absolute inset-0 bg-black/80 z-20 flex flex-col items-center justify-center">
                    <div className="w-64 h-1 bg-gray-800 rounded-full overflow-hidden mb-6">
                      <div className="h-full bg-amber-500 animate-weave" />
                    </div>
                    <div className="font-mono text-sm text-amber-500 uppercase tracking-widest animate-pulse space-y-2 text-center">
                      <p>PARSING ARCHITECTURE...</p>
                      <p>IDENTIFYING MATERIALS...</p>
                      <p>COMPILING SPECS...</p>
                    </div>
                  </div>
                )}
                
                {blueprint && !isAnalyzing && (
                  <div className="w-full h-full p-8 animate-[fadeIn_0.8s_ease-out] flex flex-col relative">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-amber-500/50 shadow-[0_0_15px_rgba(234,179,8,0.6)] animate-scan pointer-events-none z-0" />
                    
                    <div className="relative z-10 flex flex-col h-full">
                      <div className="flex justify-between items-start border-b border-gray-800 pb-6 mb-6 animate-fadeInUp">
                        <div>
                          <h4 className="text-sm font-bold uppercase tracking-widest text-white border-b border-gray-700/50 pb-2 mb-4">STEP 2: BLUEPRINT READY</h4>
                          <h3 className="text-2xl font-serif text-white italic">BT Specification</h3>
                          <p className="text-[10px] font-mono text-stone-500 mt-1">REF: {blueprint.id}</p>
                        </div>
                        <div className="px-3 py-1 border border-amber-600/50 rounded-full text-amber-500 text-xs font-mono uppercase animate-pulse shadow-md">
                          Ready for Review
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-8 mb-8">
                        <div className="space-y-1 animate-fadeInUp">
                          <p className="text-[10px] uppercase text-stone-500 font-bold tracking-wider">Bag Architecture</p>
                          <p className="text-xl text-white font-serif border-l-2 border-amber-600 pl-3">{blueprint.type}</p>
                        </div>
                        <div className="space-y-1 animate-fadeInUp">
                          <p className="text-[10px] uppercase text-stone-500 font-bold tracking-wider">Est. Crafting Time</p>
                          <p className="text-lg text-white font-serif">{blueprint.hours} Hours</p>
                        </div>
                      </div>
                      
                      <div className="bg-gray-800/70 rounded-lg p-6 mb-8 border border-gray-700 animate-fadeInUp">
                        <p className="text-[10px] uppercase text-stone-500 font-bold tracking-wider mb-4">Detected Material Composition</p>
                        <ul className="space-y-3">
                          {blueprint.materials.map((mat, i) => (
                            <li key={i} className="flex items-center text-sm text-stone-300 animate-fadeInUp">
                              <Check size={14} className="text-emerald-500 mr-3" />{mat}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="mt-auto flex items-center justify-between pt-6 border-t border-gray-800 animate-fadeInUp">
                        <div>
                          <p className="text-[10px] uppercase text-stone-500 font-bold tracking-wider">Estimated Cost</p>
                          <p className="text-xl font-serif text-white/90 italic">Quote upon Review</p>
                        </div>
                        <button
                          onClick={handleWhatsAppOrder}
                          disabled={isUploadingReference}
                          className={`bg-white text-black px-6 py-4 rounded-lg font-extrabold uppercase text-sm tracking-widest transition-all duration-300 flex items-center shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_25px_rgba(234,179,8,0.6)] transform hover:-translate-y-1 ${isUploadingReference ? 'opacity-60 cursor-not-allowed' : 'hover:bg-amber-500 hover:text-black'}`}
                        >
                          {isUploadingReference ? (
                            <><Loader2 size={16} className="mr-2 animate-spin" /> UPLOADING REFERENCE...</>
                          ) : (
                            <>CONFIRM VIA WHATSAPP <ArrowRight size={16} className="ml-2" /></>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
};
