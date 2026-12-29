var wms_layers = [];


        var lyr_ESRISatellite_0 = new ol.layer.Tile({
            'title': 'ESRI Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_TBE_Ampek_Koto_Final_1 = new ol.format.GeoJSON();
var features_TBE_Ampek_Koto_Final_1 = format_TBE_Ampek_Koto_Final_1.readFeatures(json_TBE_Ampek_Koto_Final_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TBE_Ampek_Koto_Final_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TBE_Ampek_Koto_Final_1.addFeatures(features_TBE_Ampek_Koto_Final_1);
var lyr_TBE_Ampek_Koto_Final_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TBE_Ampek_Koto_Final_1, 
                style: style_TBE_Ampek_Koto_Final_1,
                popuplayertitle: 'TBE_Ampek_Koto_Final',
                interactive: true,
    title: 'TBE_Ampek_Koto_Final<br />\
    <img src="styles/legend/TBE_Ampek_Koto_Final_1_0.png" /> 1<br />\
    <img src="styles/legend/TBE_Ampek_Koto_Final_1_1.png" /> 2<br />\
    <img src="styles/legend/TBE_Ampek_Koto_Final_1_2.png" /> 3<br />\
    <img src="styles/legend/TBE_Ampek_Koto_Final_1_3.png" /> 4<br />\
    <img src="styles/legend/TBE_Ampek_Koto_Final_1_4.png" /> 5<br />\
    <img src="styles/legend/TBE_Ampek_Koto_Final_1_5.png" /> <br />' });
var format_TBE_web_ringan_2 = new ol.format.GeoJSON();
var features_TBE_web_ringan_2 = format_TBE_web_ringan_2.readFeatures(json_TBE_web_ringan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TBE_web_ringan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TBE_web_ringan_2.addFeatures(features_TBE_web_ringan_2);
var lyr_TBE_web_ringan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TBE_web_ringan_2, 
                style: style_TBE_web_ringan_2,
                popuplayertitle: 'TBE_web_ringan',
                interactive: true,
    title: 'TBE_web_ringan<br />\
    <img src="styles/legend/TBE_web_ringan_2_0.png" /> 1<br />\
    <img src="styles/legend/TBE_web_ringan_2_1.png" /> 2<br />\
    <img src="styles/legend/TBE_web_ringan_2_2.png" /> 3<br />\
    <img src="styles/legend/TBE_web_ringan_2_3.png" /> 4<br />\
    <img src="styles/legend/TBE_web_ringan_2_4.png" /> 5<br />\
    <img src="styles/legend/TBE_web_ringan_2_5.png" /> <br />' });

lyr_ESRISatellite_0.setVisible(true);lyr_TBE_Ampek_Koto_Final_1.setVisible(true);lyr_TBE_web_ringan_2.setVisible(true);
var layersList = [lyr_ESRISatellite_0,lyr_TBE_Ampek_Koto_Final_1,lyr_TBE_web_ringan_2];
lyr_TBE_Ampek_Koto_Final_1.set('fieldAliases', {'fid': 'fid', 'DN': 'DN', 'Luas_Ha': 'Luas_Ha', });
lyr_TBE_web_ringan_2.set('fieldAliases', {'fid': 'fid', 'DN': 'DN', 'Luas_Ha': 'Luas(Hektar)', 'Kelas_TBE': 'Tingkat Bahaya Erosi', });
lyr_TBE_Ampek_Koto_Final_1.set('fieldImages', {'fid': 'TextEdit', 'DN': 'TextEdit', 'Luas_Ha': 'TextEdit', });
lyr_TBE_web_ringan_2.set('fieldImages', {'fid': 'Hidden', 'DN': 'Hidden', 'Luas_Ha': 'TextEdit', 'Kelas_TBE': 'TextEdit', });
lyr_TBE_Ampek_Koto_Final_1.set('fieldLabels', {'fid': 'no label', 'DN': 'no label', 'Luas_Ha': 'no label', });
lyr_TBE_web_ringan_2.set('fieldLabels', {'Luas_Ha': 'inline label - visible with data', 'Kelas_TBE': 'inline label - visible with data', });
lyr_TBE_web_ringan_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});