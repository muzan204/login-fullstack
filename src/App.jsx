import { useState } from 'react'

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from 'firebase/auth'

import { auth } from './firebase'

import './style.css'

function App(){

  const [email,setEmail] = useState('')
  const [senha,setSenha] = useState('')
  const [usuario,setUsuario] = useState(null)
  const [mostrarSenha,setMostrarSenha] = useState(false)

  async function cadastrar(){

    if(!email || !senha){
      alert('Preencha todos os campos')
      return
    }

    try{

      const user = await createUserWithEmailAndPassword(
        auth,
        email,
        senha
      )

      setUsuario(user.user)

      alert('Conta criada com sucesso 🚀')

    }catch(err){

      alert(err.message)

    }

  }

  async function login(){

    if(!email || !senha){
      alert('Preencha todos os campos')
      return
    }

    try{

      const user = await signInWithEmailAndPassword(
        auth,
        email,
        senha
      )

      setUsuario(user.user)

      alert('Login realizado 🚀')

    }catch(err){

      alert(err.message)

    }

  }

  async function sair(){

    await signOut(auth)

    setUsuario(null)

  }

  return(

    <div className='container'>

      <div className='background'></div>

      <div className='box'>

        <div className='logo'>🚀</div>

        <h1>Sistema Full Stack</h1>

        {
          usuario ? (

            <div className='painel'>

              <h2>Bem-vindo</h2>

              <p>{usuario.email}</p>

              <button onClick={sair}>
                Sair
              </button>

            </div>

          ) : (

            <div>

              <input
              type='email'
              placeholder='Digite seu email'
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              />

              <div className='senha-box'>

                <input
                type={mostrarSenha ? 'text' : 'password'}
                placeholder='Digite sua senha'
                value={senha}
                onChange={(e)=>setSenha(e.target.value)}
                />

                <span
                onClick={()=>setMostrarSenha(!mostrarSenha)}
                >
                  {mostrarSenha ? '🙈' : '👁️'}
                </span>

              </div>

              <button onClick={login}>
                Entrar
              </button>

              <button onClick={cadastrar}>
                Criar Conta
              </button>

            </div>

          )
        }

      </div>

    </div>

  )

}

export default App