import react from "react";
import { View, Text, Button } from "react";


function Hello() {
    
  return (
    <View>
        <Text>If you want to leave back to beginning page, click "Bye"</Text>
        <View style={{marginTop: 300}}>
            <Button title="Bye" onPress={() => navigation.navigate('Home')} />
        </View>
    </View>
  );
};

export default Hello;