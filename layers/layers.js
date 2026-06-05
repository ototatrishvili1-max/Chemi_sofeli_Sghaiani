var wms_layers = [];


        var lyr_GoogleSatelliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_gis_osm_places_free_1_villages_1 = new ol.format.GeoJSON();
var features_gis_osm_places_free_1_villages_1 = format_gis_osm_places_free_1_villages_1.readFeatures(json_gis_osm_places_free_1_villages_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_gis_osm_places_free_1_villages_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_gis_osm_places_free_1_villages_1.addFeatures(features_gis_osm_places_free_1_villages_1);
var lyr_gis_osm_places_free_1_villages_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_gis_osm_places_free_1_villages_1, 
                style: style_gis_osm_places_free_1_villages_1,
                popuplayertitle: 'gis_osm_places_free_1_villages',
                interactive: false,
                title: '<img src="styles/legend/gis_osm_places_free_1_villages_1.png" /> gis_osm_places_free_1_villages'
            });
var format_gis_osm_water_a_free_1_2 = new ol.format.GeoJSON();
var features_gis_osm_water_a_free_1_2 = format_gis_osm_water_a_free_1_2.readFeatures(json_gis_osm_water_a_free_1_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_gis_osm_water_a_free_1_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_gis_osm_water_a_free_1_2.addFeatures(features_gis_osm_water_a_free_1_2);
var lyr_gis_osm_water_a_free_1_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_gis_osm_water_a_free_1_2, 
                style: style_gis_osm_water_a_free_1_2,
                popuplayertitle: 'gis_osm_water_a_free_1',
                interactive: false,
                title: '<img src="styles/legend/gis_osm_water_a_free_1_2.png" /> gis_osm_water_a_free_1'
            });
var format_gis_osm_places_free_1_3 = new ol.format.GeoJSON();
var features_gis_osm_places_free_1_3 = format_gis_osm_places_free_1_3.readFeatures(json_gis_osm_places_free_1_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_gis_osm_places_free_1_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_gis_osm_places_free_1_3.addFeatures(features_gis_osm_places_free_1_3);
var lyr_gis_osm_places_free_1_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_gis_osm_places_free_1_3, 
                style: style_gis_osm_places_free_1_3,
                popuplayertitle: 'gis_osm_places_free_1',
                interactive: true,
                title: '<img src="styles/legend/gis_osm_places_free_1_3.png" /> gis_osm_places_free_1'
            });
var format_osm_water_a_free_kaspi_4 = new ol.format.GeoJSON();
var features_osm_water_a_free_kaspi_4 = format_osm_water_a_free_kaspi_4.readFeatures(json_osm_water_a_free_kaspi_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_osm_water_a_free_kaspi_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_osm_water_a_free_kaspi_4.addFeatures(features_osm_water_a_free_kaspi_4);
var lyr_osm_water_a_free_kaspi_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_osm_water_a_free_kaspi_4, 
                style: style_osm_water_a_free_kaspi_4,
                popuplayertitle: 'osm_water_a_free_kaspi',
                interactive: true,
                title: '<img src="styles/legend/osm_water_a_free_kaspi_4.png" /> osm_water_a_free_kaspi'
            });
var format_Kaspi_Municipality_5 = new ol.format.GeoJSON();
var features_Kaspi_Municipality_5 = format_Kaspi_Municipality_5.readFeatures(json_Kaspi_Municipality_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kaspi_Municipality_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kaspi_Municipality_5.addFeatures(features_Kaspi_Municipality_5);
var lyr_Kaspi_Municipality_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kaspi_Municipality_5, 
                style: style_Kaspi_Municipality_5,
                popuplayertitle: 'Kaspi_Municipality',
                interactive: false,
                title: '<img src="styles/legend/Kaspi_Municipality_5.png" /> Kaspi_Municipality'
            });
var format_osm_water_a_free_kaspi_UTM_6 = new ol.format.GeoJSON();
var features_osm_water_a_free_kaspi_UTM_6 = format_osm_water_a_free_kaspi_UTM_6.readFeatures(json_osm_water_a_free_kaspi_UTM_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_osm_water_a_free_kaspi_UTM_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_osm_water_a_free_kaspi_UTM_6.addFeatures(features_osm_water_a_free_kaspi_UTM_6);
var lyr_osm_water_a_free_kaspi_UTM_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_osm_water_a_free_kaspi_UTM_6, 
                style: style_osm_water_a_free_kaspi_UTM_6,
                popuplayertitle: 'osm_water_a_free_kaspi_UTM',
                interactive: true,
                title: '<img src="styles/legend/osm_water_a_free_kaspi_UTM_6.png" /> osm_water_a_free_kaspi_UTM'
            });
var format_Jvari_7 = new ol.format.GeoJSON();
var features_Jvari_7 = format_Jvari_7.readFeatures(json_Jvari_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jvari_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jvari_7.addFeatures(features_Jvari_7);
var lyr_Jvari_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jvari_7, 
                style: style_Jvari_7,
                popuplayertitle: 'Jvari',
                interactive: false,
                title: '<img src="styles/legend/Jvari_7.png" /> Jvari'
            });
var format_Sasaflao_8 = new ol.format.GeoJSON();
var features_Sasaflao_8 = format_Sasaflao_8.readFeatures(json_Sasaflao_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sasaflao_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sasaflao_8.addFeatures(features_Sasaflao_8);
var lyr_Sasaflao_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sasaflao_8, 
                style: style_Sasaflao_8,
                popuplayertitle: 'Sasaflao',
                interactive: false,
                title: '<img src="styles/legend/Sasaflao_8.png" /> Sasaflao'
            });
var format_Skola_9 = new ol.format.GeoJSON();
var features_Skola_9 = format_Skola_9.readFeatures(json_Skola_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Skola_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Skola_9.addFeatures(features_Skola_9);
var lyr_Skola_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Skola_9, 
                style: style_Skola_9,
                popuplayertitle: 'Skola',
                interactive: false,
                title: '<img src="styles/legend/Skola_9.png" /> Skola'
            });
var format_skilawert_10 = new ol.format.GeoJSON();
var features_skilawert_10 = format_skilawert_10.readFeatures(json_skilawert_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_skilawert_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_skilawert_10.addFeatures(features_skilawert_10);
var lyr_skilawert_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_skilawert_10, 
                style: style_skilawert_10,
                popuplayertitle: 'skilawert',
                interactive: false,
                title: '<img src="styles/legend/skilawert_10.png" /> skilawert'
            });
var format_nakvetebi_11 = new ol.format.GeoJSON();
var features_nakvetebi_11 = format_nakvetebi_11.readFeatures(json_nakvetebi_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_nakvetebi_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_nakvetebi_11.addFeatures(features_nakvetebi_11);
var lyr_nakvetebi_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_nakvetebi_11, 
                style: style_nakvetebi_11,
                popuplayertitle: 'nakvetebi',
                interactive: true,
    title: 'nakvetebi<br />\
    <img src="styles/legend/nakvetebi_11_0.png" /> 1<br />\
    <img src="styles/legend/nakvetebi_11_1.png" /> 10<br />\
    <img src="styles/legend/nakvetebi_11_2.png" /> 11<br />\
    <img src="styles/legend/nakvetebi_11_3.png" /> 12<br />\
    <img src="styles/legend/nakvetebi_11_4.png" /> 13<br />\
    <img src="styles/legend/nakvetebi_11_5.png" /> 14<br />\
    <img src="styles/legend/nakvetebi_11_6.png" /> 15<br />\
    <img src="styles/legend/nakvetebi_11_7.png" /> 16<br />\
    <img src="styles/legend/nakvetebi_11_8.png" /> 17<br />\
    <img src="styles/legend/nakvetebi_11_9.png" /> 18<br />\
    <img src="styles/legend/nakvetebi_11_10.png" /> 19<br />\
    <img src="styles/legend/nakvetebi_11_11.png" /> 2<br />\
    <img src="styles/legend/nakvetebi_11_12.png" /> 20<br />\
    <img src="styles/legend/nakvetebi_11_13.png" /> 21<br />\
    <img src="styles/legend/nakvetebi_11_14.png" /> 22<br />\
    <img src="styles/legend/nakvetebi_11_15.png" /> 23<br />\
    <img src="styles/legend/nakvetebi_11_16.png" /> 3<br />\
    <img src="styles/legend/nakvetebi_11_17.png" /> 4<br />\
    <img src="styles/legend/nakvetebi_11_18.png" /> 5<br />\
    <img src="styles/legend/nakvetebi_11_19.png" /> 6<br />\
    <img src="styles/legend/nakvetebi_11_20.png" /> 7<br />\
    <img src="styles/legend/nakvetebi_11_21.png" /> 8<br />\
    <img src="styles/legend/nakvetebi_11_22.png" /> 9<br />\
    <img src="styles/legend/nakvetebi_11_23.png" /> <br />' });
var format_Mtavari_Gza_12 = new ol.format.GeoJSON();
var features_Mtavari_Gza_12 = format_Mtavari_Gza_12.readFeatures(json_Mtavari_Gza_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Mtavari_Gza_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Mtavari_Gza_12.addFeatures(features_Mtavari_Gza_12);
var lyr_Mtavari_Gza_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Mtavari_Gza_12, 
                style: style_Mtavari_Gza_12,
                popuplayertitle: 'Mtavari_Gza',
                interactive: true,
                title: '<img src="styles/legend/Mtavari_Gza_12.png" /> Mtavari_Gza'
            });
var format_shemovlitigza_13 = new ol.format.GeoJSON();
var features_shemovlitigza_13 = format_shemovlitigza_13.readFeatures(json_shemovlitigza_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_shemovlitigza_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_shemovlitigza_13.addFeatures(features_shemovlitigza_13);
var lyr_shemovlitigza_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_shemovlitigza_13, 
                style: style_shemovlitigza_13,
                popuplayertitle: 'shemovlitigza',
                interactive: true,
                title: '<img src="styles/legend/shemovlitigza_13.png" /> shemovlitigza'
            });
var format_gzaeklesiisken_14 = new ol.format.GeoJSON();
var features_gzaeklesiisken_14 = format_gzaeklesiisken_14.readFeatures(json_gzaeklesiisken_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_gzaeklesiisken_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_gzaeklesiisken_14.addFeatures(features_gzaeklesiisken_14);
var lyr_gzaeklesiisken_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_gzaeklesiisken_14, 
                style: style_gzaeklesiisken_14,
                popuplayertitle: 'gzaeklesiisken',
                interactive: true,
                title: '<img src="styles/legend/gzaeklesiisken_14.png" /> gzaeklesiisken'
            });
var format_Tower_15 = new ol.format.GeoJSON();
var features_Tower_15 = format_Tower_15.readFeatures(json_Tower_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tower_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tower_15.addFeatures(features_Tower_15);
var lyr_Tower_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tower_15, 
                style: style_Tower_15,
                popuplayertitle: 'Tower',
                interactive: false,
                title: '<img src="styles/legend/Tower_15.png" /> Tower'
            });
var format_School_16 = new ol.format.GeoJSON();
var features_School_16 = format_School_16.readFeatures(json_School_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_School_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_School_16.addFeatures(features_School_16);
var lyr_School_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_School_16, 
                style: style_School_16,
                popuplayertitle: 'School',
                interactive: false,
                title: '<img src="styles/legend/School_16.png" /> School'
            });
var format_Eklesia_17 = new ol.format.GeoJSON();
var features_Eklesia_17 = format_Eklesia_17.readFeatures(json_Eklesia_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Eklesia_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Eklesia_17.addFeatures(features_Eklesia_17);
var lyr_Eklesia_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Eklesia_17, 
                style: style_Eklesia_17,
                popuplayertitle: 'Eklesia',
                interactive: false,
                title: '<img src="styles/legend/Eklesia_17.png" /> Eklesia'
            });
var format_saxlebi_deni_18 = new ol.format.GeoJSON();
var features_saxlebi_deni_18 = format_saxlebi_deni_18.readFeatures(json_saxlebi_deni_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_saxlebi_deni_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_saxlebi_deni_18.addFeatures(features_saxlebi_deni_18);
var lyr_saxlebi_deni_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_saxlebi_deni_18, 
                style: style_saxlebi_deni_18,
                popuplayertitle: 'saxlebi_deni',
                interactive: false,
    title: 'saxlebi_deni<br />\
    <img src="styles/legend/saxlebi_deni_18_0.png" /> ar aris<br />\
    <img src="styles/legend/saxlebi_deni_18_1.png" /> aris<br />\
    <img src="styles/legend/saxlebi_deni_18_2.png" /> <br />' });
var format_saxlebi_19 = new ol.format.GeoJSON();
var features_saxlebi_19 = format_saxlebi_19.readFeatures(json_saxlebi_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_saxlebi_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_saxlebi_19.addFeatures(features_saxlebi_19);
var lyr_saxlebi_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_saxlebi_19, 
                style: style_saxlebi_19,
                popuplayertitle: 'saxlebi',
                interactive: false,
                title: '<img src="styles/legend/saxlebi_19.png" /> saxlebi'
            });
var format_Koshki_20 = new ol.format.GeoJSON();
var features_Koshki_20 = format_Koshki_20.readFeatures(json_Koshki_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Koshki_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Koshki_20.addFeatures(features_Koshki_20);
var lyr_Koshki_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Koshki_20, 
                style: style_Koshki_20,
                popuplayertitle: 'Koshki',
                interactive: false,
                title: '<img src="styles/legend/Koshki_20.png" /> Koshki'
            });
var format_photo_21 = new ol.format.GeoJSON();
var features_photo_21 = format_photo_21.readFeatures(json_photo_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_photo_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_photo_21.addFeatures(features_photo_21);
var lyr_photo_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_photo_21, 
                style: style_photo_21,
                popuplayertitle: 'photo',
                interactive: false,
                title: '<img src="styles/legend/photo_21.png" /> photo'
            });

lyr_GoogleSatelliteHybrid_0.setVisible(true);lyr_gis_osm_places_free_1_villages_1.setVisible(true);lyr_gis_osm_water_a_free_1_2.setVisible(true);lyr_gis_osm_places_free_1_3.setVisible(true);lyr_osm_water_a_free_kaspi_4.setVisible(true);lyr_Kaspi_Municipality_5.setVisible(true);lyr_osm_water_a_free_kaspi_UTM_6.setVisible(true);lyr_Jvari_7.setVisible(true);lyr_Sasaflao_8.setVisible(true);lyr_Skola_9.setVisible(true);lyr_skilawert_10.setVisible(true);lyr_nakvetebi_11.setVisible(true);lyr_Mtavari_Gza_12.setVisible(true);lyr_shemovlitigza_13.setVisible(true);lyr_gzaeklesiisken_14.setVisible(true);lyr_Tower_15.setVisible(true);lyr_School_16.setVisible(true);lyr_Eklesia_17.setVisible(true);lyr_saxlebi_deni_18.setVisible(true);lyr_saxlebi_19.setVisible(true);lyr_Koshki_20.setVisible(true);lyr_photo_21.setVisible(true);
var layersList = [lyr_GoogleSatelliteHybrid_0,lyr_gis_osm_places_free_1_villages_1,lyr_gis_osm_water_a_free_1_2,lyr_gis_osm_places_free_1_3,lyr_osm_water_a_free_kaspi_4,lyr_Kaspi_Municipality_5,lyr_osm_water_a_free_kaspi_UTM_6,lyr_Jvari_7,lyr_Sasaflao_8,lyr_Skola_9,lyr_skilawert_10,lyr_nakvetebi_11,lyr_Mtavari_Gza_12,lyr_shemovlitigza_13,lyr_gzaeklesiisken_14,lyr_Tower_15,lyr_School_16,lyr_Eklesia_17,lyr_saxlebi_deni_18,lyr_saxlebi_19,lyr_Koshki_20,lyr_photo_21];
lyr_gis_osm_places_free_1_villages_1.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'population': 'population', 'name': 'name', });
lyr_gis_osm_water_a_free_1_2.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', });
lyr_gis_osm_places_free_1_3.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'population': 'population', 'name': 'name', });
lyr_osm_water_a_free_kaspi_4.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', });
lyr_Kaspi_Municipality_5.set('fieldAliases', {'fid': 'fid', 'OBJECTID_1': 'OBJECTID_1', 'DISTR_ENG': 'DISTR_ENG', 'MUNICIPAL': 'MUNICIPAL', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_osm_water_a_free_kaspi_UTM_6.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'Area_UTM': 'Area_UTM', });
lyr_Jvari_7.set('fieldAliases', {'fid': 'fid', 'id': 'id', });
lyr_Sasaflao_8.set('fieldAliases', {'fid': 'fid', 'id': 'id', });
lyr_Skola_9.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'name': 'name', 'surname': 'surname', 'p/n': 'p/n', });
lyr_skilawert_10.set('fieldAliases', {'id': 'id', });
lyr_nakvetebi_11.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'farti': 'farti', 'Area_WGS': 'Area_WGS', 'Area_UTM': 'Area_UTM', 'perimeter_WGS': 'perimeter_WGS', 'perimeter_UTM': 'perimeter_UTM', 'string': 'string', 'int': 'int', });
lyr_Mtavari_Gza_12.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'length_WGS': 'length_WGS', 'length_UTM': 'length_UTM', 'edit_string': 'edit_string', 'edit_int': 'edit_int', 'qucha': 'qucha', });
lyr_shemovlitigza_13.set('fieldAliases', {'id': 'id', 'qucha': 'qucha', });
lyr_gzaeklesiisken_14.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'length_WGS': 'length_WGS', 'length_UTM': 'length_UTM', });
lyr_Tower_15.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'x': 'x', 'y': 'y', });
lyr_School_16.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'x': 'x', 'y': 'y', });
lyr_Eklesia_17.set('fieldAliases', {'fid': 'fid', 'id': 'id', });
lyr_saxlebi_deni_18.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'name': 'name', 'surname': 'surname', 'p_n': 'p_n', 'deni': 'deni', 'x_WGS': 'x_WGS', 'y_WGS': 'y_WGS', 'x_UTM': 'x_UTM', 'y_UTM': 'y_UTM', });
lyr_saxlebi_19.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'name': 'name', 'surname': 'surname', 'p_n': 'p_n', 'deni': 'deni', 'x_WGS': 'x_WGS', 'y_WGS': 'y_WGS', 'x_UTM': 'x_UTM', 'y_UTM': 'y_UTM', });
lyr_Koshki_20.set('fieldAliases', {'fid': 'fid', 'id': 'id', });
lyr_photo_21.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'Name': 'Name', 'Date': 'Date', 'Time': 'Time', 'Lon': 'Lon', 'Lat': 'Lat', 'Altitude': 'Altitude', 'North': 'North', 'Azimuth': 'Azimuth', 'Cam. Maker': 'Cam. Maker', 'Cam. Model': 'Cam. Model', 'Title': 'Title', 'Comment': 'Comment', 'Path': 'Path', 'RelPath': 'RelPath', 'Timestamp': 'Timestamp', 'Images': 'Images', 'Link': 'Link', 'Descriptio': 'Descriptio', });
lyr_gis_osm_places_free_1_villages_1.set('fieldImages', {'fid': '', 'osm_id': '', 'code': '', 'fclass': '', 'population': '', 'name': '', });
lyr_gis_osm_water_a_free_1_2.set('fieldImages', {'osm_id': '', 'code': '', 'fclass': '', 'name': '', });
lyr_gis_osm_places_free_1_3.set('fieldImages', {'osm_id': '', 'code': '', 'fclass': '', 'population': '', 'name': '', });
lyr_osm_water_a_free_kaspi_4.set('fieldImages', {'fid': '', 'osm_id': '', 'code': '', 'fclass': '', 'name': '', });
lyr_Kaspi_Municipality_5.set('fieldImages', {'fid': '', 'OBJECTID_1': '', 'DISTR_ENG': '', 'MUNICIPAL': '', 'SHAPE_Leng': '', 'SHAPE_Area': '', });
lyr_osm_water_a_free_kaspi_UTM_6.set('fieldImages', {'fid': 'TextEdit', 'osm_id': 'TextEdit', 'code': 'Range', 'fclass': 'TextEdit', 'name': 'TextEdit', 'Area_UTM': 'TextEdit', });
lyr_Jvari_7.set('fieldImages', {'fid': '', 'id': 'TextEdit', });
lyr_Sasaflao_8.set('fieldImages', {'fid': '', 'id': 'TextEdit', });
lyr_Skola_9.set('fieldImages', {'fid': '', 'id': 'TextEdit', 'name': '', 'surname': '', 'p/n': '', });
lyr_skilawert_10.set('fieldImages', {'id': 'TextEdit', });
lyr_nakvetebi_11.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'farti': 'TextEdit', 'Area_WGS': '', 'Area_UTM': '', 'perimeter_WGS': '', 'perimeter_UTM': '', 'string': '', 'int': '', });
lyr_Mtavari_Gza_12.set('fieldImages', {'fid': '', 'id': 'TextEdit', 'length_WGS': '', 'length_UTM': '', 'edit_string': '', 'edit_int': '', 'qucha': '', });
lyr_shemovlitigza_13.set('fieldImages', {'id': 'TextEdit', 'qucha': '', });
lyr_gzaeklesiisken_14.set('fieldImages', {'fid': '', 'id': 'TextEdit', 'length_WGS': '', 'length_UTM': '', });
lyr_Tower_15.set('fieldImages', {'fid': '', 'osm_id': '', 'code': '', 'fclass': '', 'name': '', 'x': '', 'y': '', });
lyr_School_16.set('fieldImages', {'fid': '', 'osm_id': '', 'code': '', 'fclass': '', 'name': '', 'x': '', 'y': '', });
lyr_Eklesia_17.set('fieldImages', {'fid': '', 'id': '', });
lyr_saxlebi_deni_18.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'name': 'TextEdit', 'surname': 'TextEdit', 'p_n': 'TextEdit', 'deni': 'TextEdit', 'x_WGS': '', 'y_WGS': '', 'x_UTM': '', 'y_UTM': '', });
lyr_saxlebi_19.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'name': 'TextEdit', 'surname': 'TextEdit', 'p_n': 'TextEdit', 'deni': 'TextEdit', 'x_WGS': 'TextEdit', 'y_WGS': 'TextEdit', 'x_UTM': 'TextEdit', 'y_UTM': 'TextEdit', });
lyr_Koshki_20.set('fieldImages', {'fid': '', 'id': 'TextEdit', });
lyr_photo_21.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'Name': 'TextEdit', 'Date': 'TextEdit', 'Time': 'TextEdit', 'Lon': 'TextEdit', 'Lat': 'TextEdit', 'Altitude': 'TextEdit', 'North': 'TextEdit', 'Azimuth': 'TextEdit', 'Cam. Maker': 'TextEdit', 'Cam. Model': 'TextEdit', 'Title': 'TextEdit', 'Comment': 'TextEdit', 'Path': 'TextEdit', 'RelPath': 'TextEdit', 'Timestamp': 'TextEdit', 'Images': 'TextEdit', 'Link': 'TextEdit', 'Descriptio': 'TextEdit', });
lyr_gis_osm_places_free_1_villages_1.set('fieldLabels', {'fid': 'no label', 'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'population': 'no label', 'name': 'no label', });
lyr_gis_osm_water_a_free_1_2.set('fieldLabels', {'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', });
lyr_gis_osm_places_free_1_3.set('fieldLabels', {'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'population': 'no label', 'name': 'inline label - always visible', });
lyr_osm_water_a_free_kaspi_4.set('fieldLabels', {'fid': 'no label', 'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'inline label - always visible', });
lyr_Kaspi_Municipality_5.set('fieldLabels', {'fid': 'no label', 'OBJECTID_1': 'no label', 'DISTR_ENG': 'no label', 'MUNICIPAL': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_osm_water_a_free_kaspi_UTM_6.set('fieldLabels', {'fid': 'no label', 'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', 'Area_UTM': 'no label', });
lyr_Jvari_7.set('fieldLabels', {'fid': 'no label', 'id': 'no label', });
lyr_Sasaflao_8.set('fieldLabels', {'fid': 'no label', 'id': 'no label', });
lyr_Skola_9.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'name': 'no label', 'surname': 'no label', 'p/n': 'no label', });
lyr_skilawert_10.set('fieldLabels', {'id': 'no label', });
lyr_nakvetebi_11.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'farti': 'no label', 'Area_WGS': 'no label', 'Area_UTM': 'inline label - always visible', 'perimeter_WGS': 'no label', 'perimeter_UTM': 'no label', 'string': 'no label', 'int': 'no label', });
lyr_Mtavari_Gza_12.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'length_WGS': 'no label', 'length_UTM': 'inline label - always visible', 'edit_string': 'no label', 'edit_int': 'no label', 'qucha': 'no label', });
lyr_shemovlitigza_13.set('fieldLabels', {'id': 'no label', 'qucha': 'inline label - always visible', });
lyr_gzaeklesiisken_14.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'length_WGS': 'no label', 'length_UTM': 'inline label - always visible', });
lyr_Tower_15.set('fieldLabels', {'fid': 'no label', 'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', 'x': 'no label', 'y': 'no label', });
lyr_School_16.set('fieldLabels', {'fid': 'no label', 'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', 'x': 'no label', 'y': 'no label', });
lyr_Eklesia_17.set('fieldLabels', {'fid': 'no label', 'id': 'no label', });
lyr_saxlebi_deni_18.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'name': 'no label', 'surname': 'no label', 'p_n': 'no label', 'deni': 'no label', 'x_WGS': 'no label', 'y_WGS': 'no label', 'x_UTM': 'no label', 'y_UTM': 'no label', });
lyr_saxlebi_19.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'name': 'no label', 'surname': 'no label', 'p_n': 'no label', 'deni': 'no label', 'x_WGS': 'no label', 'y_WGS': 'no label', 'x_UTM': 'no label', 'y_UTM': 'no label', });
lyr_Koshki_20.set('fieldLabels', {'fid': 'no label', 'id': 'no label', });
lyr_photo_21.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'Name': 'no label', 'Date': 'no label', 'Time': 'no label', 'Lon': 'no label', 'Lat': 'no label', 'Altitude': 'no label', 'North': 'no label', 'Azimuth': 'no label', 'Cam. Maker': 'no label', 'Cam. Model': 'no label', 'Title': 'no label', 'Comment': 'no label', 'Path': 'no label', 'RelPath': 'no label', 'Timestamp': 'no label', 'Images': 'no label', 'Link': 'no label', 'Descriptio': 'no label', });
lyr_photo_21.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});