import React from 'react'
import { View, Text, StyleSheet, Image, TouchableOpacity, TouchableNativeFeedback, Platform } from 'react-native'
import { WebView } from 'react-native-webview';
const MainPage = props => {
    let TouchableCmp = TouchableOpacity;
    if(Platform.OS === 'android' && Platform.Version >= 21){
        TouchableCmp = TouchableNativeFeedback;
    }
//    const fileUrl = 'https://www.cmu.edu/blackboard/files/evaluate/tests-example.xls';
//const officeViewer = `https://view.officeapps.live.com/op/view.aspx?src=${encodeURIComponent(fileUrl)}`;

const fileUrl = 'https://file-examples.com/wp-content/uploads/2017/02/file_example_XLS_10.xls';
const viewerUrl = `https://view.officeapps.live.com/op/view.aspx?src=${encodeURIComponent(fileUrl)}`;



    return (
 /*  
<WebView
  source={{ uri: 'https://docs.google.com/gview?embedded=true&url=https://www.example.com/sample.docx' }}
  style={{ flex: 1 }}
/> */ 


<WebView source={{ uri: officeViewer }} style={{ flex: 1 }} />


    )
}
const styles = StyleSheet.create(
    {
        recipe: {
            height: 350,
            margin: 20
        },
        touchable: {
          borderRadius: 10,
          overflow: 'hidden'
        },
        imageContainer: {
          marginTop: 30,
            width: '100%',
            height: '70%',
            borderTopLeftRadius: 10,
            borderTopRightRadius: 10,
            overflow: 'hidden'
          },
          image: {
            flex: 1,
            width: null,
            height: null,
            resizeMode: 'contain'
          },
          details: {
            alignItems: 'center',
            height: '5%',
            padding: 10
          }
          ,
          description: {
            alignItems: 'center',
            height: '25%',
            padding: 10
          },
        title: {
            marginVertical: 4,
        },
        actions: {
            flexDirection: 'row',
            justifyContent: "space-between",
            alignItems: 'center',
            height: '15%',
            paddingHorizontal: 20
        },
        tinyLogo: {
          width: 50,
          height: 50,
        }
    }
)

export default MainPage