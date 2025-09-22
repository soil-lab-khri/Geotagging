var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_OSMStandard_1 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Alappuzha_2 = new ol.format.GeoJSON();
var features_Alappuzha_2 = format_Alappuzha_2.readFeatures(json_Alappuzha_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Alappuzha_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Alappuzha_2.addFeatures(features_Alappuzha_2);
var lyr_Alappuzha_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Alappuzha_2, 
                style: style_Alappuzha_2,
                popuplayertitle: 'Alappuzha',
                interactive: true,
                title: '<img src="styles/legend/Alappuzha_2.png" /> Alappuzha'
            });
var format_Ernakulam_3 = new ol.format.GeoJSON();
var features_Ernakulam_3 = format_Ernakulam_3.readFeatures(json_Ernakulam_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Ernakulam_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Ernakulam_3.addFeatures(features_Ernakulam_3);
var lyr_Ernakulam_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Ernakulam_3, 
                style: style_Ernakulam_3,
                popuplayertitle: 'Ernakulam',
                interactive: true,
                title: '<img src="styles/legend/Ernakulam_3.png" /> Ernakulam'
            });
var format_Idukki_4 = new ol.format.GeoJSON();
var features_Idukki_4 = format_Idukki_4.readFeatures(json_Idukki_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Idukki_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Idukki_4.addFeatures(features_Idukki_4);
var lyr_Idukki_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Idukki_4, 
                style: style_Idukki_4,
                popuplayertitle: 'Idukki',
                interactive: true,
                title: '<img src="styles/legend/Idukki_4.png" /> Idukki'
            });
var format_Kannur_5 = new ol.format.GeoJSON();
var features_Kannur_5 = format_Kannur_5.readFeatures(json_Kannur_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kannur_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kannur_5.addFeatures(features_Kannur_5);
var lyr_Kannur_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kannur_5, 
                style: style_Kannur_5,
                popuplayertitle: 'Kannur',
                interactive: true,
                title: '<img src="styles/legend/Kannur_5.png" /> Kannur'
            });
var format_Kasaragod_6 = new ol.format.GeoJSON();
var features_Kasaragod_6 = format_Kasaragod_6.readFeatures(json_Kasaragod_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kasaragod_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kasaragod_6.addFeatures(features_Kasaragod_6);
var lyr_Kasaragod_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kasaragod_6, 
                style: style_Kasaragod_6,
                popuplayertitle: 'Kasaragod',
                interactive: true,
                title: '<img src="styles/legend/Kasaragod_6.png" /> Kasaragod'
            });
var format_Kollam_7 = new ol.format.GeoJSON();
var features_Kollam_7 = format_Kollam_7.readFeatures(json_Kollam_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kollam_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kollam_7.addFeatures(features_Kollam_7);
var lyr_Kollam_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kollam_7, 
                style: style_Kollam_7,
                popuplayertitle: 'Kollam',
                interactive: true,
                title: '<img src="styles/legend/Kollam_7.png" /> Kollam'
            });
var format_Kottayam_8 = new ol.format.GeoJSON();
var features_Kottayam_8 = format_Kottayam_8.readFeatures(json_Kottayam_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kottayam_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kottayam_8.addFeatures(features_Kottayam_8);
var lyr_Kottayam_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kottayam_8, 
                style: style_Kottayam_8,
                popuplayertitle: 'Kottayam',
                interactive: true,
                title: '<img src="styles/legend/Kottayam_8.png" /> Kottayam'
            });
var format_Kozhikode_9 = new ol.format.GeoJSON();
var features_Kozhikode_9 = format_Kozhikode_9.readFeatures(json_Kozhikode_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kozhikode_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kozhikode_9.addFeatures(features_Kozhikode_9);
var lyr_Kozhikode_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kozhikode_9, 
                style: style_Kozhikode_9,
                popuplayertitle: 'Kozhikode',
                interactive: true,
                title: '<img src="styles/legend/Kozhikode_9.png" /> Kozhikode'
            });
var format_Pathanamthitta_10 = new ol.format.GeoJSON();
var features_Pathanamthitta_10 = format_Pathanamthitta_10.readFeatures(json_Pathanamthitta_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pathanamthitta_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pathanamthitta_10.addFeatures(features_Pathanamthitta_10);
var lyr_Pathanamthitta_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pathanamthitta_10, 
                style: style_Pathanamthitta_10,
                popuplayertitle: 'Pathanamthitta',
                interactive: true,
                title: '<img src="styles/legend/Pathanamthitta_10.png" /> Pathanamthitta'
            });
var format_Malappuram_11 = new ol.format.GeoJSON();
var features_Malappuram_11 = format_Malappuram_11.readFeatures(json_Malappuram_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Malappuram_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Malappuram_11.addFeatures(features_Malappuram_11);
var lyr_Malappuram_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Malappuram_11, 
                style: style_Malappuram_11,
                popuplayertitle: 'Malappuram',
                interactive: true,
                title: '<img src="styles/legend/Malappuram_11.png" /> Malappuram'
            });
var format_Palakkad_12 = new ol.format.GeoJSON();
var features_Palakkad_12 = format_Palakkad_12.readFeatures(json_Palakkad_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Palakkad_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Palakkad_12.addFeatures(features_Palakkad_12);
var lyr_Palakkad_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Palakkad_12, 
                style: style_Palakkad_12,
                popuplayertitle: 'Palakkad',
                interactive: true,
                title: '<img src="styles/legend/Palakkad_12.png" /> Palakkad'
            });
var format_Thrissur_13 = new ol.format.GeoJSON();
var features_Thrissur_13 = format_Thrissur_13.readFeatures(json_Thrissur_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Thrissur_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Thrissur_13.addFeatures(features_Thrissur_13);
var lyr_Thrissur_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Thrissur_13, 
                style: style_Thrissur_13,
                popuplayertitle: 'Thrissur',
                interactive: true,
                title: '<img src="styles/legend/Thrissur_13.png" /> Thrissur'
            });
var format_Thiruvananthapuram_14 = new ol.format.GeoJSON();
var features_Thiruvananthapuram_14 = format_Thiruvananthapuram_14.readFeatures(json_Thiruvananthapuram_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Thiruvananthapuram_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Thiruvananthapuram_14.addFeatures(features_Thiruvananthapuram_14);
var lyr_Thiruvananthapuram_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Thiruvananthapuram_14, 
                style: style_Thiruvananthapuram_14,
                popuplayertitle: 'Thiruvananthapuram',
                interactive: true,
                title: '<img src="styles/legend/Thiruvananthapuram_14.png" /> Thiruvananthapuram'
            });
var format_Wayanad_15 = new ol.format.GeoJSON();
var features_Wayanad_15 = format_Wayanad_15.readFeatures(json_Wayanad_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Wayanad_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Wayanad_15.addFeatures(features_Wayanad_15);
var lyr_Wayanad_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Wayanad_15, 
                style: style_Wayanad_15,
                popuplayertitle: 'Wayanad',
                interactive: true,
                title: '<img src="styles/legend/Wayanad_15.png" /> Wayanad'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_OSMStandard_1.setVisible(true);lyr_Alappuzha_2.setVisible(true);lyr_Ernakulam_3.setVisible(true);lyr_Idukki_4.setVisible(true);lyr_Kannur_5.setVisible(true);lyr_Kasaragod_6.setVisible(true);lyr_Kollam_7.setVisible(true);lyr_Kottayam_8.setVisible(true);lyr_Kozhikode_9.setVisible(true);lyr_Pathanamthitta_10.setVisible(true);lyr_Malappuram_11.setVisible(true);lyr_Palakkad_12.setVisible(true);lyr_Thrissur_13.setVisible(true);lyr_Thiruvananthapuram_14.setVisible(true);lyr_Wayanad_15.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_OSMStandard_1,lyr_Alappuzha_2,lyr_Ernakulam_3,lyr_Idukki_4,lyr_Kannur_5,lyr_Kasaragod_6,lyr_Kollam_7,lyr_Kottayam_8,lyr_Kozhikode_9,lyr_Pathanamthitta_10,lyr_Malappuram_11,lyr_Palakkad_12,lyr_Thrissur_13,lyr_Thiruvananthapuram_14,lyr_Wayanad_15];
lyr_Alappuzha_2.set('fieldAliases', {'Name': 'Name', 'Sample ID': 'Sample ID', 'District': 'District', 'Bore Date': 'Bore Date', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'SOTR': 'SOTR', 'Borelog': 'Borelog', 'Soilreport': 'Soilreport', });
lyr_Ernakulam_3.set('fieldAliases', {'Name': 'Name', 'Sample ID': 'Sample ID', 'District': 'District', 'Bore Date': 'Bore Date', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'SOTR': 'SOTR', 'Borelog': 'Borelog', 'Soilreport': 'Soilreport', });
lyr_Idukki_4.set('fieldAliases', {'Name': 'Name', 'Sample ID': 'Sample ID', 'District': 'District', 'Bore Date': 'Bore Date', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'SOTR': 'SOTR', 'Borelog': 'Borelog', 'Soil repor': 'Soil repor', 'field_10': 'field_10', 'field_11': 'field_11', 'field_12': 'field_12', 'field_13': 'field_13', });
lyr_Kannur_5.set('fieldAliases', {'Name': 'Name', 'Sample ID': 'Sample ID', 'District': 'District', 'Bore Date': 'Bore Date', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'SOTR': 'SOTR', 'Borelog': 'Borelog', 'Soil repor': 'Soil repor', });
lyr_Kasaragod_6.set('fieldAliases', {'Name': 'Name', 'Sample ID': 'Sample ID', 'District': 'District', 'Bore Date': 'Bore Date', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'SOTR': 'SOTR', 'Borelog': 'Borelog', 'Soilreport': 'Soilreport', });
lyr_Kollam_7.set('fieldAliases', {'Name': 'Name', 'Sample ID': 'Sample ID', 'District': 'District', 'Bore Date': 'Bore Date', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'SOTR': 'SOTR', 'Borelog': 'Borelog', 'Soilreport': 'Soilreport', 'field_10': 'field_10', 'field_11': 'field_11', 'field_12': 'field_12', });
lyr_Kottayam_8.set('fieldAliases', {'Name': 'Name', 'Sample ID': 'Sample ID', 'District': 'District', 'Bore Date': 'Bore Date', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'SOTR': 'SOTR', 'Borelog': 'Borelog', 'Soil Repor': 'Soil Repor', });
lyr_Kozhikode_9.set('fieldAliases', {'Name': 'Name', 'Sample ID': 'Sample ID', 'District': 'District', 'Bore Date': 'Bore Date', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'SOTR': 'SOTR', 'Borelog': 'Borelog', 'Soilreport': 'Soilreport', });
lyr_Pathanamthitta_10.set('fieldAliases', {'Name': 'Name', 'Sample ID': 'Sample ID', 'District': 'District', 'Bore Date': 'Bore Date', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'SOTR': 'SOTR', 'Borelog': 'Borelog', 'Soilreport': 'Soilreport', 'field_10': 'field_10', 'field_11': 'field_11', 'field_12': 'field_12', 'field_13': 'field_13', 'field_14': 'field_14', });
lyr_Malappuram_11.set('fieldAliases', {'Name': 'Name', 'Sample ID': 'Sample ID', 'District': 'District', 'Bore Date': 'Bore Date', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'SOTR': 'SOTR', 'Borelog': 'Borelog', 'Soilreport': 'Soilreport', 'field_10': 'field_10', 'field_11': 'field_11', 'field_12': 'field_12', 'field_13': 'field_13', 'field_14': 'field_14', 'field_15': 'field_15', 'field_16': 'field_16', 'field_17': 'field_17', 'field_18': 'field_18', 'field_19': 'field_19', 'field_20': 'field_20', 'field_21': 'field_21', 'field_22': 'field_22', 'field_23': 'field_23', 'field_24': 'field_24', 'field_25': 'field_25', });
lyr_Palakkad_12.set('fieldAliases', {'Name': 'Name', 'Sample ID': 'Sample ID', 'District': 'District', 'Bore Date': 'Bore Date', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'SOTR': 'SOTR', 'Borelog': 'Borelog', 'Soilreport': 'Soilreport', });
lyr_Thrissur_13.set('fieldAliases', {'Name': 'Name', 'Sample ID': 'Sample ID', 'District': 'District', 'Bore Date': 'Bore Date', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'SOTR': 'SOTR', 'Borelog': 'Borelog', 'Soilreport': 'Soilreport', 'field_10': 'field_10', 'field_11': 'field_11', 'field_12': 'field_12', 'field_13': 'field_13', 'field_14': 'field_14', 'field_15': 'field_15', 'field_16': 'field_16', 'field_17': 'field_17', 'field_18': 'field_18', 'field_19': 'field_19', 'field_20': 'field_20', 'field_21': 'field_21', });
lyr_Thiruvananthapuram_14.set('fieldAliases', {'Name': 'Name', 'Sample ID': 'Sample ID', 'District': 'District', 'Bore Date': 'Bore Date', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'SOTR': 'SOTR', 'Borelog': 'Borelog', 'Soilreport': 'Soilreport', 'field_10': 'field_10', 'field_11': 'field_11', 'field_12': 'field_12', 'field_13': 'field_13', 'field_14': 'field_14', 'field_15': 'field_15', 'field_16': 'field_16', 'field_17': 'field_17', 'field_18': 'field_18', 'field_19': 'field_19', 'field_20': 'field_20', 'field_21': 'field_21', 'field_22': 'field_22', 'field_23': 'field_23', 'field_24': 'field_24', 'field_25': 'field_25', });
lyr_Wayanad_15.set('fieldAliases', {'Name': 'Name', 'Sample ID': 'Sample ID', 'District': 'District', 'Bore Date': 'Bore Date', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'SOTR': 'SOTR', 'Borelog': 'Borelog', 'Soilreport': 'Soilreport', });
lyr_Alappuzha_2.set('fieldImages', {'Name': '', 'Sample ID': '', 'District': '', 'Bore Date': '', 'Latitude': '', 'Longitude': '', 'SOTR': '', 'Borelog': '', 'Soilreport': '', });
lyr_Ernakulam_3.set('fieldImages', {'Name': '', 'Sample ID': '', 'District': '', 'Bore Date': '', 'Latitude': '', 'Longitude': '', 'SOTR': '', 'Borelog': '', 'Soilreport': '', });
lyr_Idukki_4.set('fieldImages', {'Name': '', 'Sample ID': '', 'District': '', 'Bore Date': '', 'Latitude': '', 'Longitude': '', 'SOTR': '', 'Borelog': '', 'Soil repor': '', 'field_10': '', 'field_11': '', 'field_12': '', 'field_13': '', });
lyr_Kannur_5.set('fieldImages', {'Name': '', 'Sample ID': '', 'District': '', 'Bore Date': '', 'Latitude': '', 'Longitude': '', 'SOTR': '', 'Borelog': '', 'Soil repor': '', });
lyr_Kasaragod_6.set('fieldImages', {'Name': '', 'Sample ID': '', 'District': '', 'Bore Date': '', 'Latitude': '', 'Longitude': '', 'SOTR': '', 'Borelog': '', 'Soilreport': '', });
lyr_Kollam_7.set('fieldImages', {'Name': '', 'Sample ID': '', 'District': '', 'Bore Date': '', 'Latitude': '', 'Longitude': '', 'SOTR': '', 'Borelog': '', 'Soilreport': '', 'field_10': '', 'field_11': '', 'field_12': '', });
lyr_Kottayam_8.set('fieldImages', {'Name': '', 'Sample ID': '', 'District': '', 'Bore Date': '', 'Latitude': '', 'Longitude': '', 'SOTR': '', 'Borelog': '', 'Soil Repor': '', });
lyr_Kozhikode_9.set('fieldImages', {'Name': '', 'Sample ID': '', 'District': '', 'Bore Date': '', 'Latitude': '', 'Longitude': '', 'SOTR': '', 'Borelog': '', 'Soilreport': '', });
lyr_Pathanamthitta_10.set('fieldImages', {'Name': '', 'Sample ID': '', 'District': '', 'Bore Date': '', 'Latitude': '', 'Longitude': '', 'SOTR': '', 'Borelog': '', 'Soilreport': '', 'field_10': '', 'field_11': '', 'field_12': '', 'field_13': '', 'field_14': '', });
lyr_Malappuram_11.set('fieldImages', {'Name': '', 'Sample ID': '', 'District': '', 'Bore Date': '', 'Latitude': '', 'Longitude': '', 'SOTR': '', 'Borelog': '', 'Soilreport': '', 'field_10': '', 'field_11': '', 'field_12': '', 'field_13': '', 'field_14': '', 'field_15': '', 'field_16': '', 'field_17': '', 'field_18': '', 'field_19': '', 'field_20': '', 'field_21': '', 'field_22': '', 'field_23': '', 'field_24': '', 'field_25': '', });
lyr_Palakkad_12.set('fieldImages', {'Name': '', 'Sample ID': '', 'District': '', 'Bore Date': '', 'Latitude': '', 'Longitude': '', 'SOTR': '', 'Borelog': '', 'Soilreport': '', });
lyr_Thrissur_13.set('fieldImages', {'Name': '', 'Sample ID': '', 'District': '', 'Bore Date': '', 'Latitude': '', 'Longitude': '', 'SOTR': '', 'Borelog': '', 'Soilreport': '', 'field_10': '', 'field_11': '', 'field_12': '', 'field_13': '', 'field_14': '', 'field_15': '', 'field_16': '', 'field_17': '', 'field_18': '', 'field_19': '', 'field_20': '', 'field_21': '', });
lyr_Thiruvananthapuram_14.set('fieldImages', {'Name': '', 'Sample ID': '', 'District': '', 'Bore Date': '', 'Latitude': '', 'Longitude': '', 'SOTR': '', 'Borelog': '', 'Soilreport': '', 'field_10': '', 'field_11': '', 'field_12': '', 'field_13': '', 'field_14': '', 'field_15': '', 'field_16': '', 'field_17': '', 'field_18': '', 'field_19': '', 'field_20': '', 'field_21': '', 'field_22': '', 'field_23': '', 'field_24': '', 'field_25': '', });
lyr_Wayanad_15.set('fieldImages', {'Name': '', 'Sample ID': '', 'District': '', 'Bore Date': '', 'Latitude': '', 'Longitude': '', 'SOTR': '', 'Borelog': '', 'Soilreport': '', });
lyr_Alappuzha_2.set('fieldLabels', {'Name': 'inline label - visible with data', 'Sample ID': 'inline label - visible with data', 'District': 'inline label - visible with data', 'Bore Date': 'inline label - visible with data', 'Latitude': 'inline label - visible with data', 'Longitude': 'inline label - visible with data', 'SOTR': 'inline label - visible with data', 'Borelog': 'inline label - visible with data', 'Soilreport': 'inline label - visible with data', });
lyr_Ernakulam_3.set('fieldLabels', {'Name': 'inline label - visible with data', 'Sample ID': 'inline label - visible with data', 'District': 'inline label - visible with data', 'Bore Date': 'inline label - visible with data', 'Latitude': 'inline label - visible with data', 'Longitude': 'inline label - visible with data', 'SOTR': 'inline label - visible with data', 'Borelog': 'inline label - visible with data', 'Soilreport': 'inline label - visible with data', });
lyr_Idukki_4.set('fieldLabels', {'Name': 'inline label - visible with data', 'Sample ID': 'inline label - visible with data', 'District': 'inline label - visible with data', 'Bore Date': 'inline label - visible with data', 'Latitude': 'inline label - visible with data', 'Longitude': 'inline label - visible with data', 'SOTR': 'inline label - visible with data', 'Borelog': 'inline label - visible with data', 'Soil repor': 'inline label - visible with data', 'field_10': 'no label', 'field_11': 'no label', 'field_12': 'no label', 'field_13': 'no label', });
lyr_Kannur_5.set('fieldLabels', {'Name': 'inline label - visible with data', 'Sample ID': 'inline label - visible with data', 'District': 'inline label - visible with data', 'Bore Date': 'inline label - visible with data', 'Latitude': 'inline label - visible with data', 'Longitude': 'inline label - visible with data', 'SOTR': 'inline label - visible with data', 'Borelog': 'inline label - visible with data', 'Soil repor': 'inline label - visible with data', });
lyr_Kasaragod_6.set('fieldLabels', {'Name': 'inline label - visible with data', 'Sample ID': 'inline label - visible with data', 'District': 'inline label - visible with data', 'Bore Date': 'inline label - visible with data', 'Latitude': 'inline label - visible with data', 'Longitude': 'inline label - visible with data', 'SOTR': 'inline label - visible with data', 'Borelog': 'inline label - visible with data', 'Soilreport': 'inline label - visible with data', });
lyr_Kollam_7.set('fieldLabels', {'Name': 'inline label - visible with data', 'Sample ID': 'inline label - visible with data', 'District': 'inline label - visible with data', 'Bore Date': 'inline label - visible with data', 'Latitude': 'inline label - visible with data', 'Longitude': 'inline label - visible with data', 'SOTR': 'inline label - visible with data', 'Borelog': 'inline label - visible with data', 'Soilreport': 'inline label - visible with data', 'field_10': 'no label', 'field_11': 'no label', 'field_12': 'no label', });
lyr_Kottayam_8.set('fieldLabels', {'Name': 'inline label - visible with data', 'Sample ID': 'inline label - visible with data', 'District': 'inline label - visible with data', 'Bore Date': 'inline label - visible with data', 'Latitude': 'inline label - visible with data', 'Longitude': 'inline label - visible with data', 'SOTR': 'inline label - visible with data', 'Borelog': 'inline label - visible with data', 'Soil Repor': 'inline label - visible with data', });
lyr_Kozhikode_9.set('fieldLabels', {'Name': 'inline label - visible with data', 'Sample ID': 'inline label - visible with data', 'District': 'inline label - visible with data', 'Bore Date': 'inline label - visible with data', 'Latitude': 'inline label - visible with data', 'Longitude': 'inline label - visible with data', 'SOTR': 'inline label - visible with data', 'Borelog': 'inline label - visible with data', 'Soilreport': 'inline label - visible with data', });
lyr_Pathanamthitta_10.set('fieldLabels', {'Name': 'inline label - visible with data', 'Sample ID': 'inline label - visible with data', 'District': 'inline label - visible with data', 'Bore Date': 'inline label - visible with data', 'Latitude': 'inline label - visible with data', 'Longitude': 'inline label - visible with data', 'SOTR': 'inline label - visible with data', 'Borelog': 'inline label - visible with data', 'Soilreport': 'inline label - visible with data', 'field_10': 'no label', 'field_11': 'no label', 'field_12': 'no label', 'field_13': 'no label', 'field_14': 'no label', });
lyr_Malappuram_11.set('fieldLabels', {'Name': 'inline label - visible with data', 'Sample ID': 'inline label - visible with data', 'District': 'inline label - visible with data', 'Bore Date': 'inline label - visible with data', 'Latitude': 'inline label - visible with data', 'Longitude': 'inline label - visible with data', 'SOTR': 'inline label - visible with data', 'Borelog': 'inline label - visible with data', 'Soilreport': 'inline label - visible with data', 'field_10': 'no label', 'field_11': 'no label', 'field_12': 'no label', 'field_13': 'no label', 'field_14': 'no label', 'field_15': 'no label', 'field_16': 'no label', 'field_17': 'no label', 'field_18': 'no label', 'field_19': 'no label', 'field_20': 'no label', 'field_21': 'no label', 'field_22': 'no label', 'field_23': 'no label', 'field_24': 'no label', 'field_25': 'no label', });
lyr_Palakkad_12.set('fieldLabels', {'Name': 'inline label - visible with data', 'Sample ID': 'inline label - visible with data', 'District': 'inline label - visible with data', 'Bore Date': 'inline label - visible with data', 'Latitude': 'inline label - visible with data', 'Longitude': 'inline label - visible with data', 'SOTR': 'inline label - visible with data', 'Borelog': 'inline label - visible with data', 'Soilreport': 'inline label - visible with data', });
lyr_Thrissur_13.set('fieldLabels', {'Name': 'inline label - visible with data', 'Sample ID': 'inline label - visible with data', 'District': 'inline label - visible with data', 'Bore Date': 'inline label - visible with data', 'Latitude': 'inline label - visible with data', 'Longitude': 'inline label - visible with data', 'SOTR': 'inline label - visible with data', 'Borelog': 'inline label - visible with data', 'Soilreport': 'inline label - visible with data', 'field_10': 'no label', 'field_11': 'no label', 'field_12': 'no label', 'field_13': 'no label', 'field_14': 'no label', 'field_15': 'no label', 'field_16': 'no label', 'field_17': 'no label', 'field_18': 'no label', 'field_19': 'no label', 'field_20': 'no label', 'field_21': 'no label', });
lyr_Thiruvananthapuram_14.set('fieldLabels', {'Name': 'inline label - visible with data', 'Sample ID': 'inline label - visible with data', 'District': 'inline label - visible with data', 'Bore Date': 'inline label - visible with data', 'Latitude': 'inline label - visible with data', 'Longitude': 'inline label - visible with data', 'SOTR': 'inline label - visible with data', 'Borelog': 'inline label - visible with data', 'Soilreport': 'inline label - visible with data', 'field_10': 'no label', 'field_11': 'no label', 'field_12': 'no label', 'field_13': 'no label', 'field_14': 'no label', 'field_15': 'no label', 'field_16': 'no label', 'field_17': 'no label', 'field_18': 'no label', 'field_19': 'no label', 'field_20': 'no label', 'field_21': 'no label', 'field_22': 'no label', 'field_23': 'no label', 'field_24': 'no label', 'field_25': 'no label', });
lyr_Wayanad_15.set('fieldLabels', {'Name': 'inline label - visible with data', 'Sample ID': 'inline label - visible with data', 'District': 'inline label - visible with data', 'Bore Date': 'inline label - visible with data', 'Latitude': 'inline label - visible with data', 'Longitude': 'inline label - visible with data', 'SOTR': 'inline label - visible with data', 'Borelog': 'inline label - visible with data', 'Soilreport': 'inline label - visible with data', });
lyr_Wayanad_15.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});