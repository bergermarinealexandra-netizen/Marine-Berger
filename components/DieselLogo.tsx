import React, { useState } from 'react';

const DieselLogo: React.FC = () => {
  const [imgError, setImgError] = useState(false);
  const shopUrl = "https://fr.diesel.com/fr/?utm_source=google&utm_medium=cpc&utm_campaign=conversion-LOWER_PURC_EMEA_FR-FR_ALW_ADW_BRAN_SRC_INTARGET--Pure+Brand_cross_&utm_content=diesel--e&ds_cid=21462455997&gclsrc=aw.ds&gad_source=1&gad_campaignid=21462455997&gbraid=0AAAAADMWs7XPDuxjhlkIj7K4tcgpTguLY&gclid=Cj0KCQiAo4TKBhDRARIsAGW29bcWRH0u1JDI_hRY8bVs4iJ7ZhhcWxzOhYaVLbS36ST8oTo9AyumyvkaAkvPEALw_wcB";

  return (
    <div className="fixed top-6 left-6 z-[60] select-none filter drop-shadow-lg">
      <a href={shopUrl} target="_blank" rel="noopener noreferrer" className="cursor-pointer block transition-transform hover:scale-105 active:scale-95">
        {/* 
           PRIORITY: Loads the image file you attached (save as diesel_logo.png).
           FALLBACK: If file is missing, renders a CSS version that looks IDENTICAL to the image.
        */}
        {!imgError ? (
          <img 
            src="./diesel_logo.png" 
            alt="DIESEL" 
            className="h-10 md:h-12 w-auto object-contain block rounded-[6px]"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="bg-[#2C6E3D] text-white px-3 pt-1.5 pb-1 rounded-[6px] inline-flex items-center justify-center">
              <span className="font-display text-2xl md:text-3xl tracking-tighter leading-none">
                DIESEL
              </span>
          </div>
        )}
      </a>
    </div>
  );
};

export default DieselLogo;