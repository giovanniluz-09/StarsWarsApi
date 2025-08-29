import { View, Text, StyleSheet, TextInput, TouchableOpacity } from "react-native";

export default function SignUp({ navigation }) {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Bem Vindo</Text>

        <View style={styles.principal}>
            <Text>Nome</Text>
            <TextInput placeholder="Digite seu Nome" />

            <Text>Email</Text>
            <TextInput placeholder="Digite seu Email" />

            <Text>Senha</Text>
            <TextInput placeholder="Digite uma Senha" />
        </View>

        <View style={styles.buttonView}>
            <TouchableOpacity style={styles.button} >
                <Text>Cadastrar</Text>
            </TouchableOpacity>
        </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
    },
    principal: {
        flex: 1,
        margin: 60,
        gap: 9,
        justifyContent: 'center'
    },
    text: {
        fontSize: 36,
        margin: 15
    },
    buttonView: {
        flex: 1,
        alignItems: 'center',
    },
    button: {
        width: 160,
        height: 30,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: "#f9f000",
        borderColor: '000',
        borderWidth: 1,
        borderRadius: 5,
    }
})