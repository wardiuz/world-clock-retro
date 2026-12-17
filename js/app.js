// Countries data with timezones and flag images
const countries = [
  // América del Sur
  { code: 'AR', name: 'Argentina', timezone: 'America/Argentina/Buenos_Aires', flag: 'https://flagcdn.com/w40/ar.png' },
  { code: 'BO', name: 'Bolivia', timezone: 'America/La_Paz', flag: 'https://flagcdn.com/w40/bo.png' },
  { code: 'BR', name: 'Brasil', timezone: 'America/Sao_Paulo', flag: 'https://flagcdn.com/w40/br.png' },
  { code: 'CL', name: 'Chile', timezone: 'America/Santiago', flag: 'https://flagcdn.com/w40/cl.png' },
  { code: 'CO', name: 'Colombia', timezone: 'America/Bogota', flag: 'https://flagcdn.com/w40/co.png' },
  { code: 'EC', name: 'Ecuador', timezone: 'America/Guayaquil', flag: 'https://flagcdn.com/w40/ec.png' },
  { code: 'GY', name: 'Guyana', timezone: 'America/Guyana', flag: 'https://flagcdn.com/w40/gy.png' },
  { code: 'PY', name: 'Paraguay', timezone: 'America/Asuncion', flag: 'https://flagcdn.com/w40/py.png' },
  { code: 'PE', name: 'Perú', timezone: 'America/Lima', flag: 'https://flagcdn.com/w40/pe.png' },
  { code: 'SR', name: 'Surinam', timezone: 'America/Paramaribo', flag: 'https://flagcdn.com/w40/sr.png' },
  { code: 'UY', name: 'Uruguay', timezone: 'America/Montevideo', flag: 'https://flagcdn.com/w40/uy.png' },
  { code: 'VE', name: 'Venezuela', timezone: 'America/Caracas', flag: 'https://flagcdn.com/w40/ve.png' },
  // América Central
  { code: 'BZ', name: 'Belice', timezone: 'America/Belize', flag: 'https://flagcdn.com/w40/bz.png' },
  { code: 'CR', name: 'Costa Rica', timezone: 'America/Costa_Rica', flag: 'https://flagcdn.com/w40/cr.png' },
  { code: 'SV', name: 'El Salvador', timezone: 'America/El_Salvador', flag: 'https://flagcdn.com/w40/sv.png' },
  { code: 'GT', name: 'Guatemala', timezone: 'America/Guatemala', flag: 'https://flagcdn.com/w40/gt.png' },
  { code: 'HN', name: 'Honduras', timezone: 'America/Tegucigalpa', flag: 'https://flagcdn.com/w40/hn.png' },
  { code: 'NI', name: 'Nicaragua', timezone: 'America/Managua', flag: 'https://flagcdn.com/w40/ni.png' },
  { code: 'PA', name: 'Panamá', timezone: 'America/Panama', flag: 'https://flagcdn.com/w40/pa.png' },
  // Caribe
  { code: 'CU', name: 'Cuba', timezone: 'America/Havana', flag: 'https://flagcdn.com/w40/cu.png' },
  { code: 'DO', name: 'República Dominicana', timezone: 'America/Santo_Domingo', flag: 'https://flagcdn.com/w40/do.png' },
  { code: 'HT', name: 'Haití', timezone: 'America/Port-au-Prince', flag: 'https://flagcdn.com/w40/ht.png' },
  { code: 'JM', name: 'Jamaica', timezone: 'America/Jamaica', flag: 'https://flagcdn.com/w40/jm.png' },
  { code: 'PR', name: 'Puerto Rico', timezone: 'America/Puerto_Rico', flag: 'https://flagcdn.com/w40/pr.png' },
  { code: 'TT', name: 'Trinidad y Tobago', timezone: 'America/Port_of_Spain', flag: 'https://flagcdn.com/w40/tt.png' },
  // América del Norte
  { code: 'CA', name: 'Canadá', timezone: 'America/Toronto', flag: 'https://flagcdn.com/w40/ca.png' },
  { code: 'MX', name: 'México', timezone: 'America/Mexico_City', flag: 'https://flagcdn.com/w40/mx.png' },
  { code: 'US', name: 'Estados Unidos', timezone: 'America/New_York', flag: 'https://flagcdn.com/w40/us.png' },
  { code: 'US-PT', name: 'EE.UU. (Pacífico)', timezone: 'America/Los_Angeles', flag: 'https://flagcdn.com/w40/us.png' },
  // Europa
  { code: 'AL', name: 'Albania', timezone: 'Europe/Tirane', flag: 'https://flagcdn.com/w40/al.png' },
  { code: 'AD', name: 'Andorra', timezone: 'Europe/Andorra', flag: 'https://flagcdn.com/w40/ad.png' },
  { code: 'AT', name: 'Austria', timezone: 'Europe/Vienna', flag: 'https://flagcdn.com/w40/at.png' },
  { code: 'BY', name: 'Bielorrusia', timezone: 'Europe/Minsk', flag: 'https://flagcdn.com/w40/by.png' },
  { code: 'BE', name: 'Bélgica', timezone: 'Europe/Brussels', flag: 'https://flagcdn.com/w40/be.png' },
  { code: 'BA', name: 'Bosnia y Herzegovina', timezone: 'Europe/Sarajevo', flag: 'https://flagcdn.com/w40/ba.png' },
  { code: 'BG', name: 'Bulgaria', timezone: 'Europe/Sofia', flag: 'https://flagcdn.com/w40/bg.png' },
  { code: 'HR', name: 'Croacia', timezone: 'Europe/Zagreb', flag: 'https://flagcdn.com/w40/hr.png' },
  { code: 'CY', name: 'Chipre', timezone: 'Asia/Nicosia', flag: 'https://flagcdn.com/w40/cy.png' },
  { code: 'CZ', name: 'República Checa', timezone: 'Europe/Prague', flag: 'https://flagcdn.com/w40/cz.png' },
  { code: 'DK', name: 'Dinamarca', timezone: 'Europe/Copenhagen', flag: 'https://flagcdn.com/w40/dk.png' },
  { code: 'EE', name: 'Estonia', timezone: 'Europe/Tallinn', flag: 'https://flagcdn.com/w40/ee.png' },
  { code: 'FI', name: 'Finlandia', timezone: 'Europe/Helsinki', flag: 'https://flagcdn.com/w40/fi.png' },
  { code: 'FR', name: 'Francia', timezone: 'Europe/Paris', flag: 'https://flagcdn.com/w40/fr.png' },
  { code: 'DE', name: 'Alemania', timezone: 'Europe/Berlin', flag: 'https://flagcdn.com/w40/de.png' },
  { code: 'GR', name: 'Grecia', timezone: 'Europe/Athens', flag: 'https://flagcdn.com/w40/gr.png' },
  { code: 'HU', name: 'Hungría', timezone: 'Europe/Budapest', flag: 'https://flagcdn.com/w40/hu.png' },
  { code: 'IS', name: 'Islandia', timezone: 'Europe/Reykjavik', flag: 'https://flagcdn.com/w40/is.png' },
  { code: 'IE', name: 'Irlanda', timezone: 'Europe/Dublin', flag: 'https://flagcdn.com/w40/ie.png' },
  { code: 'IT', name: 'Italia', timezone: 'Europe/Rome', flag: 'https://flagcdn.com/w40/it.png' },
  { code: 'XK', name: 'Kosovo', timezone: 'Europe/Belgrade', flag: 'https://flagcdn.com/w40/xk.png' },
  { code: 'LV', name: 'Letonia', timezone: 'Europe/Riga', flag: 'https://flagcdn.com/w40/lv.png' },
  { code: 'LI', name: 'Liechtenstein', timezone: 'Europe/Vaduz', flag: 'https://flagcdn.com/w40/li.png' },
  { code: 'LT', name: 'Lituania', timezone: 'Europe/Vilnius', flag: 'https://flagcdn.com/w40/lt.png' },
  { code: 'LU', name: 'Luxemburgo', timezone: 'Europe/Luxembourg', flag: 'https://flagcdn.com/w40/lu.png' },
  { code: 'MT', name: 'Malta', timezone: 'Europe/Malta', flag: 'https://flagcdn.com/w40/mt.png' },
  { code: 'MD', name: 'Moldavia', timezone: 'Europe/Chisinau', flag: 'https://flagcdn.com/w40/md.png' },
  { code: 'MC', name: 'Mónaco', timezone: 'Europe/Monaco', flag: 'https://flagcdn.com/w40/mc.png' },
  { code: 'ME', name: 'Montenegro', timezone: 'Europe/Podgorica', flag: 'https://flagcdn.com/w40/me.png' },
  { code: 'NL', name: 'Países Bajos', timezone: 'Europe/Amsterdam', flag: 'https://flagcdn.com/w40/nl.png' },
  { code: 'MK', name: 'Macedonia del Norte', timezone: 'Europe/Skopje', flag: 'https://flagcdn.com/w40/mk.png' },
  { code: 'NO', name: 'Noruega', timezone: 'Europe/Oslo', flag: 'https://flagcdn.com/w40/no.png' },
  { code: 'PL', name: 'Polonia', timezone: 'Europe/Warsaw', flag: 'https://flagcdn.com/w40/pl.png' },
  { code: 'PT', name: 'Portugal', timezone: 'Europe/Lisbon', flag: 'https://flagcdn.com/w40/pt.png' },
  { code: 'RO', name: 'Rumania', timezone: 'Europe/Bucharest', flag: 'https://flagcdn.com/w40/ro.png' },
  { code: 'RU', name: 'Rusia', timezone: 'Europe/Moscow', flag: 'https://flagcdn.com/w40/ru.png' },
  { code: 'SM', name: 'San Marino', timezone: 'Europe/San_Marino', flag: 'https://flagcdn.com/w40/sm.png' },
  { code: 'RS', name: 'Serbia', timezone: 'Europe/Belgrade', flag: 'https://flagcdn.com/w40/rs.png' },
  { code: 'SK', name: 'Eslovaquia', timezone: 'Europe/Bratislava', flag: 'https://flagcdn.com/w40/sk.png' },
  { code: 'SI', name: 'Eslovenia', timezone: 'Europe/Ljubljana', flag: 'https://flagcdn.com/w40/si.png' },
  { code: 'ES', name: 'España', timezone: 'Europe/Madrid', flag: 'https://flagcdn.com/w40/es.png' },
  { code: 'SE', name: 'Suecia', timezone: 'Europe/Stockholm', flag: 'https://flagcdn.com/w40/se.png' },
  { code: 'CH', name: 'Suiza', timezone: 'Europe/Zurich', flag: 'https://flagcdn.com/w40/ch.png' },
  { code: 'UA', name: 'Ucrania', timezone: 'Europe/Kiev', flag: 'https://flagcdn.com/w40/ua.png' },
  { code: 'GB', name: 'Reino Unido', timezone: 'Europe/London', flag: 'https://flagcdn.com/w40/gb.png' },
  { code: 'VA', name: 'Ciudad del Vaticano', timezone: 'Europe/Vatican', flag: 'https://flagcdn.com/w40/va.png' },
  // África
  { code: 'DZ', name: 'Argelia', timezone: 'Africa/Algiers', flag: 'https://flagcdn.com/w40/dz.png' },
  { code: 'AO', name: 'Angola', timezone: 'Africa/Luanda', flag: 'https://flagcdn.com/w40/ao.png' },
  { code: 'BJ', name: 'Benín', timezone: 'Africa/Porto-Novo', flag: 'https://flagcdn.com/w40/bj.png' },
  { code: 'BW', name: 'Botsuana', timezone: 'Africa/Gaborone', flag: 'https://flagcdn.com/w40/bw.png' },
  { code: 'BF', name: 'Burkina Faso', timezone: 'Africa/Ouagadougou', flag: 'https://flagcdn.com/w40/bf.png' },
  { code: 'BI', name: 'Burundi', timezone: 'Africa/Bujumbura', flag: 'https://flagcdn.com/w40/bi.png' },
  { code: 'CV', name: 'Cabo Verde', timezone: 'Atlantic/Cape_Verde', flag: 'https://flagcdn.com/w40/cv.png' },
  { code: 'CM', name: 'Camerún', timezone: 'Africa/Douala', flag: 'https://flagcdn.com/w40/cm.png' },
  { code: 'CF', name: 'República Centroafricana', timezone: 'Africa/Bangui', flag: 'https://flagcdn.com/w40/cf.png' },
  { code: 'TD', name: 'Chad', timezone: 'Africa/Ndjamena', flag: 'https://flagcdn.com/w40/td.png' },
  { code: 'KM', name: 'Comoras', timezone: 'Indian/Comoro', flag: 'https://flagcdn.com/w40/km.png' },
  { code: 'CG', name: 'Congo', timezone: 'Africa/Brazzaville', flag: 'https://flagcdn.com/w40/cg.png' },
  { code: 'CD', name: 'R.D. Congo', timezone: 'Africa/Kinshasa', flag: 'https://flagcdn.com/w40/cd.png' },
  { code: 'CI', name: 'Costa de Marfil', timezone: 'Africa/Abidjan', flag: 'https://flagcdn.com/w40/ci.png' },
  { code: 'DJ', name: 'Yibuti', timezone: 'Africa/Djibouti', flag: 'https://flagcdn.com/w40/dj.png' },
  { code: 'EG', name: 'Egipto', timezone: 'Africa/Cairo', flag: 'https://flagcdn.com/w40/eg.png' },
  { code: 'GQ', name: 'Guinea Ecuatorial', timezone: 'Africa/Malabo', flag: 'https://flagcdn.com/w40/gq.png' },
  { code: 'ER', name: 'Eritrea', timezone: 'Africa/Asmara', flag: 'https://flagcdn.com/w40/er.png' },
  { code: 'SZ', name: 'Eswatini', timezone: 'Africa/Mbabane', flag: 'https://flagcdn.com/w40/sz.png' },
  { code: 'ET', name: 'Etiopía', timezone: 'Africa/Addis_Ababa', flag: 'https://flagcdn.com/w40/et.png' },
  { code: 'GA', name: 'Gabón', timezone: 'Africa/Libreville', flag: 'https://flagcdn.com/w40/ga.png' },
  { code: 'GM', name: 'Gambia', timezone: 'Africa/Banjul', flag: 'https://flagcdn.com/w40/gm.png' },
  { code: 'GH', name: 'Ghana', timezone: 'Africa/Accra', flag: 'https://flagcdn.com/w40/gh.png' },
  { code: 'GN', name: 'Guinea', timezone: 'Africa/Conakry', flag: 'https://flagcdn.com/w40/gn.png' },
  { code: 'GW', name: 'Guinea-Bisáu', timezone: 'Africa/Bissau', flag: 'https://flagcdn.com/w40/gw.png' },
  { code: 'KE', name: 'Kenia', timezone: 'Africa/Nairobi', flag: 'https://flagcdn.com/w40/ke.png' },
  { code: 'LS', name: 'Lesoto', timezone: 'Africa/Maseru', flag: 'https://flagcdn.com/w40/ls.png' },
  { code: 'LR', name: 'Liberia', timezone: 'Africa/Monrovia', flag: 'https://flagcdn.com/w40/lr.png' },
  { code: 'LY', name: 'Libia', timezone: 'Africa/Tripoli', flag: 'https://flagcdn.com/w40/ly.png' },
  { code: 'MG', name: 'Madagascar', timezone: 'Indian/Antananarivo', flag: 'https://flagcdn.com/w40/mg.png' },
  { code: 'MW', name: 'Malaui', timezone: 'Africa/Blantyre', flag: 'https://flagcdn.com/w40/mw.png' },
  { code: 'ML', name: 'Malí', timezone: 'Africa/Bamako', flag: 'https://flagcdn.com/w40/ml.png' },
  { code: 'MR', name: 'Mauritania', timezone: 'Africa/Nouakchott', flag: 'https://flagcdn.com/w40/mr.png' },
  { code: 'MU', name: 'Mauricio', timezone: 'Indian/Mauritius', flag: 'https://flagcdn.com/w40/mu.png' },
  { code: 'MA', name: 'Marruecos', timezone: 'Africa/Casablanca', flag: 'https://flagcdn.com/w40/ma.png' },
  { code: 'MZ', name: 'Mozambique', timezone: 'Africa/Maputo', flag: 'https://flagcdn.com/w40/mz.png' },
  { code: 'NA', name: 'Namibia', timezone: 'Africa/Windhoek', flag: 'https://flagcdn.com/w40/na.png' },
  { code: 'NE', name: 'Níger', timezone: 'Africa/Niamey', flag: 'https://flagcdn.com/w40/ne.png' },
  { code: 'NG', name: 'Nigeria', timezone: 'Africa/Lagos', flag: 'https://flagcdn.com/w40/ng.png' },
  { code: 'RW', name: 'Ruanda', timezone: 'Africa/Kigali', flag: 'https://flagcdn.com/w40/rw.png' },
  { code: 'ST', name: 'Santo Tomé y Príncipe', timezone: 'Africa/Sao_Tome', flag: 'https://flagcdn.com/w40/st.png' },
  { code: 'SN', name: 'Senegal', timezone: 'Africa/Dakar', flag: 'https://flagcdn.com/w40/sn.png' },
  { code: 'SC', name: 'Seychelles', timezone: 'Indian/Mahe', flag: 'https://flagcdn.com/w40/sc.png' },
  { code: 'SL', name: 'Sierra Leona', timezone: 'Africa/Freetown', flag: 'https://flagcdn.com/w40/sl.png' },
  { code: 'SO', name: 'Somalia', timezone: 'Africa/Mogadishu', flag: 'https://flagcdn.com/w40/so.png' },
  { code: 'ZA', name: 'Sudáfrica', timezone: 'Africa/Johannesburg', flag: 'https://flagcdn.com/w40/za.png' },
  { code: 'SS', name: 'Sudán del Sur', timezone: 'Africa/Juba', flag: 'https://flagcdn.com/w40/ss.png' },
  { code: 'SD', name: 'Sudán', timezone: 'Africa/Khartoum', flag: 'https://flagcdn.com/w40/sd.png' },
  { code: 'TZ', name: 'Tanzania', timezone: 'Africa/Dar_es_Salaam', flag: 'https://flagcdn.com/w40/tz.png' },
  { code: 'TG', name: 'Togo', timezone: 'Africa/Lome', flag: 'https://flagcdn.com/w40/tg.png' },
  { code: 'TN', name: 'Túnez', timezone: 'Africa/Tunis', flag: 'https://flagcdn.com/w40/tn.png' },
  { code: 'UG', name: 'Uganda', timezone: 'Africa/Kampala', flag: 'https://flagcdn.com/w40/ug.png' },
  { code: 'ZM', name: 'Zambia', timezone: 'Africa/Lusaka', flag: 'https://flagcdn.com/w40/zm.png' },
  { code: 'ZW', name: 'Zimbabue', timezone: 'Africa/Harare', flag: 'https://flagcdn.com/w40/zw.png' },
  // Asia
  { code: 'AF', name: 'Afganistán', timezone: 'Asia/Kabul', flag: 'https://flagcdn.com/w40/af.png' },
  { code: 'AM', name: 'Armenia', timezone: 'Asia/Yerevan', flag: 'https://flagcdn.com/w40/am.png' },
  { code: 'AZ', name: 'Azerbaiyán', timezone: 'Asia/Baku', flag: 'https://flagcdn.com/w40/az.png' },
  { code: 'BH', name: 'Baréin', timezone: 'Asia/Bahrain', flag: 'https://flagcdn.com/w40/bh.png' },
  { code: 'BD', name: 'Bangladés', timezone: 'Asia/Dhaka', flag: 'https://flagcdn.com/w40/bd.png' },
  { code: 'BT', name: 'Bután', timezone: 'Asia/Thimphu', flag: 'https://flagcdn.com/w40/bt.png' },
  { code: 'BN', name: 'Brunéi', timezone: 'Asia/Brunei', flag: 'https://flagcdn.com/w40/bn.png' },
  { code: 'KH', name: 'Camboya', timezone: 'Asia/Phnom_Penh', flag: 'https://flagcdn.com/w40/kh.png' },
  { code: 'CN', name: 'China', timezone: 'Asia/Shanghai', flag: 'https://flagcdn.com/w40/cn.png' },
  { code: 'GE', name: 'Georgia', timezone: 'Asia/Tbilisi', flag: 'https://flagcdn.com/w40/ge.png' },
  { code: 'HK', name: 'Hong Kong', timezone: 'Asia/Hong_Kong', flag: 'https://flagcdn.com/w40/hk.png' },
  { code: 'IN', name: 'India', timezone: 'Asia/Kolkata', flag: 'https://flagcdn.com/w40/in.png' },
  { code: 'ID', name: 'Indonesia', timezone: 'Asia/Jakarta', flag: 'https://flagcdn.com/w40/id.png' },
  { code: 'IR', name: 'Irán', timezone: 'Asia/Tehran', flag: 'https://flagcdn.com/w40/ir.png' },
  { code: 'IQ', name: 'Irak', timezone: 'Asia/Baghdad', flag: 'https://flagcdn.com/w40/iq.png' },
  { code: 'IL', name: 'Israel', timezone: 'Asia/Jerusalem', flag: 'https://flagcdn.com/w40/il.png' },
  { code: 'JP', name: 'Japón', timezone: 'Asia/Tokyo', flag: 'https://flagcdn.com/w40/jp.png' },
  { code: 'JO', name: 'Jordania', timezone: 'Asia/Amman', flag: 'https://flagcdn.com/w40/jo.png' },
  { code: 'KZ', name: 'Kazajistán', timezone: 'Asia/Almaty', flag: 'https://flagcdn.com/w40/kz.png' },
  { code: 'KW', name: 'Kuwait', timezone: 'Asia/Kuwait', flag: 'https://flagcdn.com/w40/kw.png' },
  { code: 'KG', name: 'Kirguistán', timezone: 'Asia/Bishkek', flag: 'https://flagcdn.com/w40/kg.png' },
  { code: 'LA', name: 'Laos', timezone: 'Asia/Vientiane', flag: 'https://flagcdn.com/w40/la.png' },
  { code: 'LB', name: 'Líbano', timezone: 'Asia/Beirut', flag: 'https://flagcdn.com/w40/lb.png' },
  { code: 'MY', name: 'Malasia', timezone: 'Asia/Kuala_Lumpur', flag: 'https://flagcdn.com/w40/my.png' },
  { code: 'MV', name: 'Maldivas', timezone: 'Indian/Maldives', flag: 'https://flagcdn.com/w40/mv.png' },
  { code: 'MN', name: 'Mongolia', timezone: 'Asia/Ulaanbaatar', flag: 'https://flagcdn.com/w40/mn.png' },
  { code: 'MM', name: 'Myanmar', timezone: 'Asia/Yangon', flag: 'https://flagcdn.com/w40/mm.png' },
  { code: 'NP', name: 'Nepal', timezone: 'Asia/Kathmandu', flag: 'https://flagcdn.com/w40/np.png' },
  { code: 'KP', name: 'Corea del Norte', timezone: 'Asia/Pyongyang', flag: 'https://flagcdn.com/w40/kp.png' },
  { code: 'KR', name: 'Corea del Sur', timezone: 'Asia/Seoul', flag: 'https://flagcdn.com/w40/kr.png' },
  { code: 'OM', name: 'Omán', timezone: 'Asia/Muscat', flag: 'https://flagcdn.com/w40/om.png' },
  { code: 'PK', name: 'Pakistán', timezone: 'Asia/Karachi', flag: 'https://flagcdn.com/w40/pk.png' },
  { code: 'PS', name: 'Palestina', timezone: 'Asia/Gaza', flag: 'https://flagcdn.com/w40/ps.png' },
  { code: 'PH', name: 'Filipinas', timezone: 'Asia/Manila', flag: 'https://flagcdn.com/w40/ph.png' },
  { code: 'QA', name: 'Catar', timezone: 'Asia/Qatar', flag: 'https://flagcdn.com/w40/qa.png' },
  { code: 'SA', name: 'Arabia Saudita', timezone: 'Asia/Riyadh', flag: 'https://flagcdn.com/w40/sa.png' },
  { code: 'SG', name: 'Singapur', timezone: 'Asia/Singapore', flag: 'https://flagcdn.com/w40/sg.png' },
  { code: 'LK', name: 'Sri Lanka', timezone: 'Asia/Colombo', flag: 'https://flagcdn.com/w40/lk.png' },
  { code: 'SY', name: 'Siria', timezone: 'Asia/Damascus', flag: 'https://flagcdn.com/w40/sy.png' },
  { code: 'TW', name: 'Taiwán', timezone: 'Asia/Taipei', flag: 'https://flagcdn.com/w40/tw.png' },
  { code: 'TJ', name: 'Tayikistán', timezone: 'Asia/Dushanbe', flag: 'https://flagcdn.com/w40/tj.png' },
  { code: 'TH', name: 'Tailandia', timezone: 'Asia/Bangkok', flag: 'https://flagcdn.com/w40/th.png' },
  { code: 'TL', name: 'Timor Oriental', timezone: 'Asia/Dili', flag: 'https://flagcdn.com/w40/tl.png' },
  { code: 'TR', name: 'Turquía', timezone: 'Europe/Istanbul', flag: 'https://flagcdn.com/w40/tr.png' },
  { code: 'TM', name: 'Turkmenistán', timezone: 'Asia/Ashgabat', flag: 'https://flagcdn.com/w40/tm.png' },
  { code: 'AE', name: 'Emiratos Árabes', timezone: 'Asia/Dubai', flag: 'https://flagcdn.com/w40/ae.png' },
  { code: 'UZ', name: 'Uzbekistán', timezone: 'Asia/Tashkent', flag: 'https://flagcdn.com/w40/uz.png' },
  { code: 'VN', name: 'Vietnam', timezone: 'Asia/Ho_Chi_Minh', flag: 'https://flagcdn.com/w40/vn.png' },
  { code: 'YE', name: 'Yemen', timezone: 'Asia/Aden', flag: 'https://flagcdn.com/w40/ye.png' },
  // Oceanía
  { code: 'AU', name: 'Australia (Sydney)', timezone: 'Australia/Sydney', flag: 'https://flagcdn.com/w40/au.png' },
  { code: 'AU-P', name: 'Australia (Perth)', timezone: 'Australia/Perth', flag: 'https://flagcdn.com/w40/au.png' },
  { code: 'FJ', name: 'Fiyi', timezone: 'Pacific/Fiji', flag: 'https://flagcdn.com/w40/fj.png' },
  { code: 'KI', name: 'Kiribati', timezone: 'Pacific/Tarawa', flag: 'https://flagcdn.com/w40/ki.png' },
  { code: 'MH', name: 'Islas Marshall', timezone: 'Pacific/Majuro', flag: 'https://flagcdn.com/w40/mh.png' },
  { code: 'FM', name: 'Micronesia', timezone: 'Pacific/Chuuk', flag: 'https://flagcdn.com/w40/fm.png' },
  { code: 'NR', name: 'Nauru', timezone: 'Pacific/Nauru', flag: 'https://flagcdn.com/w40/nr.png' },
  { code: 'NZ', name: 'Nueva Zelanda', timezone: 'Pacific/Auckland', flag: 'https://flagcdn.com/w40/nz.png' },
  { code: 'PW', name: 'Palaos', timezone: 'Pacific/Palau', flag: 'https://flagcdn.com/w40/pw.png' },
  { code: 'PG', name: 'Papúa Nueva Guinea', timezone: 'Pacific/Port_Moresby', flag: 'https://flagcdn.com/w40/pg.png' },
  { code: 'WS', name: 'Samoa', timezone: 'Pacific/Apia', flag: 'https://flagcdn.com/w40/ws.png' },
  { code: 'SB', name: 'Islas Salomón', timezone: 'Pacific/Guadalcanal', flag: 'https://flagcdn.com/w40/sb.png' },
  { code: 'TO', name: 'Tonga', timezone: 'Pacific/Tongatapu', flag: 'https://flagcdn.com/w40/to.png' },
  { code: 'TV', name: 'Tuvalu', timezone: 'Pacific/Funafuti', flag: 'https://flagcdn.com/w40/tv.png' },
  { code: 'VU', name: 'Vanuatu', timezone: 'Pacific/Efate', flag: 'https://flagcdn.com/w40/vu.png' },
  // Otros
  { code: 'NZ-C', name: 'Nueva Zelanda (Chatham)', timezone: 'Pacific/Chatham', flag: 'https://flagcdn.com/w40/nz.png' }
];

// State
let addedClocks = [];
const STORAGE_KEY = 'worldClockRetro_clocks';

// DOM Elements
const countrySelect = document.getElementById('countrySelect');
const addBtn = document.getElementById('addBtn');
const clearAllBtn = document.getElementById('clearAllBtn');
const clocksGrid = document.getElementById('clocksGrid');
const emptyState = document.getElementById('emptyState');

// Initialize
function init() {
  populateCountrySelect();
  loadSavedClocks();
  setupEventListeners();
  updateAllClocks();
  setInterval(updateAllClocks, 1000);
}

// Populate country select
function populateCountrySelect() {
  countries.forEach(country => {
    const option = document.createElement('option');
    option.value = country.code;
    option.textContent = `${country.name}`;
    countrySelect.appendChild(option);
  });
}

// Load saved clocks from localStorage
function loadSavedClocks() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      addedClocks = JSON.parse(saved);
    } catch {
      addedClocks = [];
    }
  }
  renderClocks();
}

// Save clocks to localStorage
function saveClocks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(addedClocks));
}

// Setup event listeners
function setupEventListeners() {
  countrySelect.addEventListener('change', () => {
    addBtn.disabled = !countrySelect.value;
  });

  addBtn.addEventListener('click', addClock);
  clearAllBtn.addEventListener('click', clearAllClocks);
}

// Add a new clock
function addClock() {
  const countryCode = countrySelect.value;
  if (!countryCode) return;

  const country = countries.find(c => c.code === countryCode);
  if (!country) return;

  // Check if already added
  if (addedClocks.some(c => c.code === countryCode)) {
    alert('Este país ya está agregado!');
    return;
  }

  addedClocks.push(country);
  saveClocks();
  renderClocks();

  // Reset select
  countrySelect.value = '';
  addBtn.disabled = true;
}

// Remove a clock
function removeClock(code) {
  addedClocks = addedClocks.filter(c => c.code !== code);
  saveClocks();
  renderClocks();
}

// Clear all clocks
function clearAllClocks() {
  if (addedClocks.length === 0) return;
  if (confirm('¿Eliminar todos los relojes?')) {
    addedClocks = [];
    saveClocks();
    renderClocks();
  }
}

// Render all clocks
function renderClocks() {
  // Mark already-added countries in the select
  Array.from(countrySelect.options).forEach(opt => {
    if (opt.value) opt.disabled = addedClocks.some(c => c.code === opt.value);
  });
  clearAllBtn.disabled = addedClocks.length === 0;

  if (addedClocks.length === 0) {
    clocksGrid.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🌍</div>
        <p>SELECCIONA UN PAÍS PARA COMENZAR</p>
        <p class="hint">Elige un país en la lista y pulsa «Agregar reloj».</p>
      </div>
    `;
    return;
  }

  clocksGrid.innerHTML = addedClocks.map((country, index) => {
    const variant = (index % 4) + 1;
    return createClockCard(country, variant);
  }).join('');

  updateAllClocks();
}

// "America/Argentina/Buenos_Aires" -> "Buenos Aires"
function formatZoneName(timezone) {
  return timezone.split('/').pop().replace(/_/g, ' ');
}

// Create clock card HTML
function createClockCard(country, variant) {
  return `
    <article class="clock-card variant-${variant}" data-code="${country.code}">
      <div class="clock-header">
        <img class="flag" src="${country.flag}" alt="Bandera de ${country.name}" loading="lazy">
        <div class="country-text">
          <div class="country-name" title="${country.name}">${country.name}</div>
          <div class="timezone-label" title="${country.timezone}">
            <span class="utc-offset" id="offset-${country.code}">UTC</span> · ${formatZoneName(country.timezone)}
          </div>
        </div>
        <button class="delete-btn" onclick="removeClock('${country.code}')" aria-label="Eliminar reloj de ${country.name}" title="Eliminar">
          <svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
        </button>
      </div>
      <div class="digital-display">
        <div class="time-display" id="time-${country.code}">--<span class="colon">:</span>--<span class="colon">:</span><span class="seconds">--</span></div>
        <span class="ampm" id="ampm-${country.code}">--</span>
      </div>
      <div class="date-display">
        <span class="weekday" id="weekday-${country.code}">---</span>
        <span class="full-date" id="date-${country.code}">--/--/----</span>
      </div>
    </article>
  `;
}

// Update all clocks
function updateAllClocks() {
  addedClocks.forEach(country => {
    updateClock(country);
  });
}

// Update single clock
function updateClock(country) {
  const now = new Date();

  // Get time in specific timezone
  const options = {
    timeZone: country.timezone,
    hour12: true,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    weekday: 'long',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  };

  const formatter = new Intl.DateTimeFormat('es-ES', options);
  const parts = formatter.formatToParts(now);

  const partMap = {};
  parts.forEach(part => {
    partMap[part.type] = part.value;
  });

  // Update time display
  const timeElement = document.getElementById(`time-${country.code}`);
  if (timeElement) {
    const hours = partMap.hour.padStart(2, '0');
    const minutes = partMap.minute.padStart(2, '0');
    const seconds = partMap.second.padStart(2, '0');

    timeElement.innerHTML = `${hours}<span class="colon">:</span>${minutes}<span class="colon">:</span><span class="seconds">${seconds}</span>`;
  }

  // AM/PM badge ("p. m." -> "PM")
  const ampmElement = document.getElementById(`ampm-${country.code}`);
  if (ampmElement && partMap.dayPeriod) {
    ampmElement.textContent = partMap.dayPeriod.replace(/[\s.]/g, '').toUpperCase();
  }

  // UTC offset ("GMT-5" -> "UTC-5")
  const offsetElement = document.getElementById(`offset-${country.code}`);
  if (offsetElement) {
    const tzName = new Intl.DateTimeFormat('en-US', { timeZone: country.timezone, timeZoneName: 'shortOffset' })
      .formatToParts(now)
      .find(p => p.type === 'timeZoneName');
    if (tzName) offsetElement.textContent = tzName.value.replace('GMT', 'UTC');
  }

  // Update date display
  const weekdayElement = document.getElementById(`weekday-${country.code}`);
  const dateElement = document.getElementById(`date-${country.code}`);

  if (weekdayElement) {
    weekdayElement.textContent = partMap.weekday;
  }

  if (dateElement) {
    dateElement.textContent = `${partMap.day}/${partMap.month}/${partMap.year}`;
  }
}

// Start the app
init();
