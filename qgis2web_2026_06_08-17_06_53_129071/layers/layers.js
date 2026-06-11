ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:9377").setExtent([4656191.685925, 2001789.634504, 4732317.424572, 2031480.905003]);
var wms_layers = [];


        var lyr_EsriWorldShadedRelief_0 = new ol.layer.Tile({
            'title': 'Esri.WorldShadedRelief',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_colombia_formatosidx100k_1 = new ol.format.GeoJSON();
var features_colombia_formatosidx100k_1 = format_colombia_formatosidx100k_1.readFeatures(json_colombia_formatosidx100k_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:9377'});
var jsonSource_colombia_formatosidx100k_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_colombia_formatosidx100k_1.addFeatures(features_colombia_formatosidx100k_1);
var lyr_colombia_formatosidx100k_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_colombia_formatosidx100k_1, 
                style: style_colombia_formatosidx100k_1,
                popuplayertitle: 'colombia_formatos — idx100k',
                interactive: false,
                title: '<img src="styles/legend/colombia_formatosidx100k_1.png" /> colombia_formatos — idx100k'
            });
var format_Departamentos_2 = new ol.format.GeoJSON();
var features_Departamentos_2 = format_Departamentos_2.readFeatures(json_Departamentos_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:9377'});
var jsonSource_Departamentos_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Departamentos_2.addFeatures(features_Departamentos_2);
var lyr_Departamentos_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Departamentos_2, 
                style: style_Departamentos_2,
                popuplayertitle: 'Departamentos',
                interactive: true,
                title: '<img src="styles/legend/Departamentos_2.png" /> Departamentos'
            });
var format_Municipios_3 = new ol.format.GeoJSON();
var features_Municipios_3 = format_Municipios_3.readFeatures(json_Municipios_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:9377'});
var jsonSource_Municipios_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Municipios_3.addFeatures(features_Municipios_3);
var lyr_Municipios_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Municipios_3, 
                style: style_Municipios_3,
                popuplayertitle: 'Municipios',
                interactive: true,
                title: '<img src="styles/legend/Municipios_3.png" /> Municipios'
            });
var format_Drenajesreas_4 = new ol.format.GeoJSON();
var features_Drenajesreas_4 = format_Drenajesreas_4.readFeatures(json_Drenajesreas_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:9377'});
var jsonSource_Drenajesreas_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Drenajesreas_4.addFeatures(features_Drenajesreas_4);
var lyr_Drenajesreas_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Drenajesreas_4,
maxResolution:140.02261080597134,
 
                style: style_Drenajesreas_4,
                popuplayertitle: 'Drenajes (áreas)',
                interactive: true,
                title: '<img src="styles/legend/Drenajesreas_4.png" /> Drenajes (áreas)'
            });
var format_Drenajes_5 = new ol.format.GeoJSON();
var features_Drenajes_5 = format_Drenajes_5.readFeatures(json_Drenajes_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:9377'});
var jsonSource_Drenajes_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Drenajes_5.addFeatures(features_Drenajes_5);
var lyr_Drenajes_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Drenajes_5,
maxResolution:140.02261080597134,
 
                style: style_Drenajes_5,
                popuplayertitle: 'Drenajes',
                interactive: true,
                title: '<img src="styles/legend/Drenajes_5.png" /> Drenajes'
            });
var format_Poblaciones_6 = new ol.format.GeoJSON();
var features_Poblaciones_6 = format_Poblaciones_6.readFeatures(json_Poblaciones_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:9377'});
var jsonSource_Poblaciones_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Poblaciones_6.addFeatures(features_Poblaciones_6);
var lyr_Poblaciones_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Poblaciones_6, 
                style: style_Poblaciones_6,
                popuplayertitle: 'Poblaciones',
                interactive: false,
    title: 'Poblaciones<br />\
    <img src="styles/legend/Poblaciones_6_0.png" /> Centro Poblado tipo Caserío<br />\
    <img src="styles/legend/Poblaciones_6_1.png" /> Centro Poblado tipo Corregimiento<br />\
    <img src="styles/legend/Poblaciones_6_2.png" /> Centro Poblado<br />\
    <img src="styles/legend/Poblaciones_6_3.png" /> Centro Poblado tipo Inspección de Policía<br />\
    <img src="styles/legend/Poblaciones_6_4.png" /> Centro Poblado tipo Inspección de Policía Departamental<br />\
    <img src="styles/legend/Poblaciones_6_5.png" /> Centro Poblado tipo Inspección de Polinía Municipal<br />\
    <img src="styles/legend/Poblaciones_6_6.png" /> Otros Centros Poblados<br />' });

lyr_EsriWorldShadedRelief_0.setVisible(true);lyr_colombia_formatosidx100k_1.setVisible(true);lyr_Departamentos_2.setVisible(true);lyr_Municipios_3.setVisible(true);lyr_Drenajesreas_4.setVisible(true);lyr_Drenajes_5.setVisible(true);lyr_Poblaciones_6.setVisible(true);
var layersList = [lyr_EsriWorldShadedRelief_0,lyr_colombia_formatosidx100k_1,lyr_Departamentos_2,lyr_Municipios_3,lyr_Drenajesreas_4,lyr_Drenajes_5,lyr_Poblaciones_6];
lyr_colombia_formatosidx100k_1.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'OBJECTID_1': 'OBJECTID', 'AREA': 'AREA', 'PERIMETER': 'PERIMETER', 'INDEX_': 'INDEX_', 'INDEX_ID': 'INDEX_ID', 'TILE_NAME': 'TILE_NAME', 'LOCATION': 'LOCATION', 'IDPL': 'IDPL', 'ORIGEN': 'ORIGEN', 'LIMITE': 'LIMITE', 'MPIOS': 'MPIOS', 'C_POBS': 'C_POBS', 'DPTOS': 'DPTOS', 'ZONA': 'ZONA', 'Shape_Leng': 'Shape_Leng', 'IGAC_DIGIT': 'IGAC_DIGIT', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr_Departamentos_2.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'ADEP_NOMBR': 'ADEP_NOMBR', 'ADEP_CODG_': 'ADEP_CODG_', 'Shape_Leng': 'Shape_Leng', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr_Municipios_3.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NMG': 'NMG', 'NOMBREDEPT': 'NOMBREDEPT', 'DANE': 'DANE', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr_Drenajesreas_4.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'OBJECTID_1': 'OBJECTID', 'DREDOBLE_N': 'DREDOBLE_N', 'DREDOBLE_T': 'DREDOBLE_T', 'DREDOBLE_1': 'DREDOBLE_1', 'DREDOBLE_O': 'DREDOBLE_O', 'DREDOBLE_C': 'DREDOBLE_C', 'DREDOBLE_I': 'DREDOBLE_I', 'DREDOBLE_2': 'DREDOBLE_2', 'DREDOBLE_E': 'DREDOBLE_E', 'DREDOBLE_F': 'DREDOBLE_F', 'DREDOBLE_3': 'DREDOBLE_3', 'DREDOBLE_S': 'DREDOBLE_S', 'DREDOBLE_V': 'DREDOBLE_V', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr_Drenajes_5.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'OBJECTID_1': 'OBJECTID', 'DRESENC_NO': 'DRESENC_NO', 'DRESENC_CO': 'DRESENC_CO', 'DRESENC_TS': 'DRESENC_TS', 'DRESENC_NT': 'DRESENC_NT', 'DRESENC__1': 'DRESENC__1', 'DRESENC_OR': 'DRESENC_OR', 'DRESENC_ID': 'DRESENC_ID', 'DRESENC_CN': 'DRESENC_CN', 'DRESENC_SI': 'DRESENC_SI', 'DRESENC_ES': 'DRESENC_ES', 'DRESENC_FU': 'DRESENC_FU', 'DRESENC_IN': 'DRESENC_IN', 'DRESENC_VE': 'DRESENC_VE', 'Shape_Length': 'Shape_Length', });
lyr_Poblaciones_6.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'CPOB_CODIGO': 'CPOB_CODIGO', 'CPOB_NOMBRE': 'CPOB_NOMBRE', 'CPOB_NOMBRE_DPTO': 'CPOB_NOMBRE_DPTO', 'CPOB_NOMBRE_MPIO': 'CPOB_NOMBRE_MPIO', 'CPOB_CONDIV': 'CPOB_CONDIV', 'CPOB_TIPO': 'CPOB_TIPO', 'CPOB_ESCALA': 'CPOB_ESCALA', 'CPOB_FUENTE': 'CPOB_FUENTE', 'CPOB_INDICE': 'CPOB_INDICE', 'CPOB_SIMBOLO': 'CPOB_SIMBOLO', 'CPOB_VERSION': 'CPOB_VERSION', 'CPOB_CODIGO_DPTO': 'CPOB_CODIGO_DPTO', 'CPOB_CODIGO_MPIO': 'CPOB_CODIGO_MPIO', });
lyr_colombia_formatosidx100k_1.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'OBJECTID_1': 'TextEdit', 'AREA': 'TextEdit', 'PERIMETER': 'TextEdit', 'INDEX_': 'Range', 'INDEX_ID': 'Range', 'TILE_NAME': 'TextEdit', 'LOCATION': 'TextEdit', 'IDPL': 'TextEdit', 'ORIGEN': 'TextEdit', 'LIMITE': 'TextEdit', 'MPIOS': 'TextEdit', 'C_POBS': 'TextEdit', 'DPTOS': 'TextEdit', 'ZONA': 'Range', 'Shape_Leng': 'TextEdit', 'IGAC_DIGIT': 'Range', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Departamentos_2.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'ADEP_NOMBR': 'TextEdit', 'ADEP_CODG_': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Municipios_3.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'NMG': 'TextEdit', 'NOMBREDEPT': 'TextEdit', 'DANE': 'TextEdit', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Drenajesreas_4.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'OBJECTID_1': 'TextEdit', 'DREDOBLE_N': 'TextEdit', 'DREDOBLE_T': 'TextEdit', 'DREDOBLE_1': 'TextEdit', 'DREDOBLE_O': 'Range', 'DREDOBLE_C': 'Range', 'DREDOBLE_I': 'TextEdit', 'DREDOBLE_2': 'TextEdit', 'DREDOBLE_E': 'Range', 'DREDOBLE_F': 'TextEdit', 'DREDOBLE_3': 'TextEdit', 'DREDOBLE_S': 'TextEdit', 'DREDOBLE_V': 'TextEdit', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Drenajes_5.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'OBJECTID_1': 'TextEdit', 'DRESENC_NO': 'TextEdit', 'DRESENC_CO': 'TextEdit', 'DRESENC_TS': 'TextEdit', 'DRESENC_NT': 'TextEdit', 'DRESENC__1': 'Range', 'DRESENC_OR': 'Range', 'DRESENC_ID': 'TextEdit', 'DRESENC_CN': 'TextEdit', 'DRESENC_SI': 'TextEdit', 'DRESENC_ES': 'Range', 'DRESENC_FU': 'TextEdit', 'DRESENC_IN': 'TextEdit', 'DRESENC_VE': 'TextEdit', 'Shape_Length': 'TextEdit', });
lyr_Poblaciones_6.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'CPOB_CODIGO': 'TextEdit', 'CPOB_NOMBRE': 'TextEdit', 'CPOB_NOMBRE_DPTO': 'TextEdit', 'CPOB_NOMBRE_MPIO': 'TextEdit', 'CPOB_CONDIV': 'Range', 'CPOB_TIPO': 'TextEdit', 'CPOB_ESCALA': 'Range', 'CPOB_FUENTE': 'TextEdit', 'CPOB_INDICE': 'TextEdit', 'CPOB_SIMBOLO': 'TextEdit', 'CPOB_VERSION': 'TextEdit', 'CPOB_CODIGO_DPTO': 'TextEdit', 'CPOB_CODIGO_MPIO': 'TextEdit', });
lyr_colombia_formatosidx100k_1.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'OBJECTID_1': 'no label', 'AREA': 'no label', 'PERIMETER': 'no label', 'INDEX_': 'no label', 'INDEX_ID': 'no label', 'TILE_NAME': 'no label', 'LOCATION': 'no label', 'IDPL': 'no label', 'ORIGEN': 'no label', 'LIMITE': 'no label', 'MPIOS': 'no label', 'C_POBS': 'no label', 'DPTOS': 'no label', 'ZONA': 'no label', 'Shape_Leng': 'no label', 'IGAC_DIGIT': 'no label', 'Shape_Length': 'no label', 'Shape_Area': 'no label', });
lyr_Departamentos_2.set('fieldLabels', {'fid': 'hidden field', 'OBJECTID': 'hidden field', 'ADEP_NOMBR': 'inline label - always visible', 'ADEP_CODG_': 'hidden field', 'Shape_Leng': 'hidden field', 'Shape_Length': 'hidden field', 'Shape_Area': 'hidden field', });
lyr_Municipios_3.set('fieldLabels', {'fid': 'hidden field', 'OBJECTID': 'hidden field', 'NMG': 'inline label - always visible', 'NOMBREDEPT': 'inline label - always visible', 'DANE': 'hidden field', 'Shape_Length': 'hidden field', 'Shape_Area': 'hidden field', });
lyr_Drenajesreas_4.set('fieldLabels', {'fid': 'hidden field', 'OBJECTID': 'hidden field', 'OBJECTID_1': 'hidden field', 'DREDOBLE_N': 'inline label - always visible', 'DREDOBLE_T': 'hidden field', 'DREDOBLE_1': 'hidden field', 'DREDOBLE_O': 'hidden field', 'DREDOBLE_C': 'hidden field', 'DREDOBLE_I': 'hidden field', 'DREDOBLE_2': 'hidden field', 'DREDOBLE_E': 'hidden field', 'DREDOBLE_F': 'hidden field', 'DREDOBLE_3': 'hidden field', 'DREDOBLE_S': 'hidden field', 'DREDOBLE_V': 'hidden field', 'Shape_Length': 'hidden field', 'Shape_Area': 'hidden field', });
lyr_Drenajes_5.set('fieldLabels', {'fid': 'hidden field', 'OBJECTID': 'hidden field', 'OBJECTID_1': 'hidden field', 'DRESENC_NO': 'inline label - always visible', 'DRESENC_CO': 'hidden field', 'DRESENC_TS': 'hidden field', 'DRESENC_NT': 'hidden field', 'DRESENC__1': 'hidden field', 'DRESENC_OR': 'hidden field', 'DRESENC_ID': 'hidden field', 'DRESENC_CN': 'hidden field', 'DRESENC_SI': 'hidden field', 'DRESENC_ES': 'hidden field', 'DRESENC_FU': 'hidden field', 'DRESENC_IN': 'hidden field', 'DRESENC_VE': 'hidden field', 'Shape_Length': 'hidden field', });
lyr_Poblaciones_6.set('fieldLabels', {'fid': 'hidden field', 'OBJECTID': 'hidden field', 'CPOB_CODIGO': 'hidden field', 'CPOB_NOMBRE': 'inline label - always visible', 'CPOB_NOMBRE_DPTO': 'inline label - always visible', 'CPOB_NOMBRE_MPIO': 'hidden field', 'CPOB_CONDIV': 'hidden field', 'CPOB_TIPO': 'hidden field', 'CPOB_ESCALA': 'hidden field', 'CPOB_FUENTE': 'hidden field', 'CPOB_INDICE': 'hidden field', 'CPOB_SIMBOLO': 'hidden field', 'CPOB_VERSION': 'hidden field', 'CPOB_CODIGO_DPTO': 'hidden field', 'CPOB_CODIGO_MPIO': 'hidden field', });
lyr_Poblaciones_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});