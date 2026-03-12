import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Midnight in Marais',
    price: 28.00,
    description: 'A deep, complex roast inspired by the midnight streets of Paris.',
    roast: 'Dark',
    notes: 'Dark chocolate, smoked cedar, velvet',
    location: 'Paris, France',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBHL_f5KVRrzEDLcHxUwl86CmYkDbx3BTFcO4Yu710eoqcxlN6PHjHxypLmX4iUoXRwVYOTjueyb-CO0-ITw1kire2fNsg78ExnMpVqQyNPVvYpP6Tws-1C11AKz_JZ82ew3lfzmPRps2gV2mkh2O-bnsyM9BgUxjedjLLbmkJxrtppCBkVNscocu-7Lyir2Ge2JQ8ARlXn4wmhrC-j-rb_JAyhQm3yPpBdYKjo_xD1vzAPgObpQO0q19WdCT09iDG7HZZiwpQdy-w',
    isLimited: true
  },
  {
    id: '2',
    name: 'Saint-Germain Light',
    price: 24.00,
    description: 'Elegant and floral, perfect for a morning in the 6th arrondissement.',
    roast: 'Light',
    notes: 'Floral bouquet, citrus zest, honey',
    location: 'Ethiopia',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCQcePwM0Wvf6HvD2SNVLF40CPXUGC9kmhpuvb42835sP1cKaihEQRF7oyPZfFvpQIrJCNwwflzSveIL02oqPMjDcWmywaR9Nzcf5kFJKKmY4tipazooU6hQWD4VOhrPeMfaMEwSsea0fO3RygG7hZzi10QM65OiMzP1o_kgp1dw4J7DyLG-l2PU2EOCJTEBWraFdIUi6CPY9vcfZ04sHrDeXfzhvRJ96IgFZhOsrztfFVRs_RsJnPclxBLIEtViZiKOwH5P-Xo9pI'
  },
  {
    id: '3',
    name: 'Onyx Noir Roast',
    price: 32.00,
    description: 'Our signature bold roast with unmatched depth.',
    roast: 'Dark',
    notes: 'Deep caramel, spice, bold richness',
    location: 'Sumatra',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAD6yf12LsuluUQ4GbnT8M9Esp6NWw4xZL8kNJUgQKf_BPpkMCv8-gxl--DgGzM27t9Xfd_dgmyZq67rmZZB_sbSEbuKFDF2m6PK0RfqldmS0pVnYXo72bMG9Cvcf9XwKSnhwpJLip0C6l_1rWDMQT2mC_Xwx7Aq385COL1wr0x_WOfcd85yJ17QK5rzGc3_awGsbcXUlcaxpZ-k85TzRGRivPup-QLwkN4g19lbDY5kIsXnEfCWYIDdM4jyPYPf7rTKqwaLMCX6g4'
  },
  {
    id: '4',
    name: 'Ethiopia Yirgacheffe',
    price: 22.00,
    description: 'Classic floral and citrus notes from the birthplace of coffee.',
    roast: 'Light',
    notes: 'Floral, citrus, light body',
    location: 'Yirgacheffe, Ethiopia',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD0Bsg3uKeFoyubbr-QJ7vOh8_T1DuBIl8XUehY8i1H5PDEM-cHhiZ9Oc6uBg9-J81Lvw66hnuMie632wXtVACr2nd4ylNo7riZasB5BYHaX02K14Dn6JVrOiRAq4QtSK2g-09VTUzEeMpXLmmxdguxjTxwQp-5TJJkgw0SecjcTS4xSp7P21X_HdSCz07_6obJxgCiwb_k3dfpxAIUVCvM-PCada8iwXKqIQPpjNuqqzSDEjBCOUBG1lG7x4MaWLNCL0iuuhgBpgg',
    isBestseller: true
  }
];

export const SPECIAL_EDITIONS: Product[] = [
  {
    id: 's1',
    name: 'Panama Geisha Gold',
    price: 65.00,
    description: 'The pinnacle of specialty coffee. Jasmine, peach, and bergamot notes with a silky body.',
    roast: 'Light',
    notes: 'Jasmine, peach, bergamot',
    location: 'Panama',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-Lo0tOR4ruBW6BBXvRexFOwguXDvkq4WscIXQWyiDO86ShEP7S7zSBEV7_g_omCPX7-b4v359DK2Zfjg3CgU5vMPshzgbt8Vglu0_pUiFw96Y5-fz0B5QDVc1D2oatkzR8Y0Hex66VG8HQUJDKsadkNL1PWMzNzLBJbeIyc6smlmN8x9_NfiRCeDQXRDYvNPuXPV9Q5xWOTWU5bX1CtLkwYAAX9-iuFm4YOQnMJI5VZC8I4ZUvjdPb929LtRqWnXo9sfuCTMEMVI'
  },
  {
    id: 's2',
    name: 'Jamaica Blue Mountain',
    price: 48.00,
    description: 'Exceedingly smooth with vibrant acidity and a mild, chocolatey finish.',
    roast: 'Medium',
    notes: 'Smooth, chocolatey, vibrant acidity',
    location: 'Jamaica',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuARDd9BnYtJuThRMArzXIENqGQPH0MKRIuZrOcuyuzHmrdGk7JD9Y3p89n5P9JZgC_f8OevFLSSLX7Oa1aVzZs6jyF89JtUf-jBuGhYpVyXVKW-5I80W8hs2QWy0ldNGfDdxBcTy0tRO_4TS_CZOlh3-GlbAH6bPhTVP_z5GVC3m9N991YZ-Wc7upzBoIMVJpWviZhS9WXycQxZWP_f9zJzy5y0nOVVWjHcb4vYtqF9ERxZY4sZxdod-Nrculjfbqje3FbBK-B2pNU'
  }
];
