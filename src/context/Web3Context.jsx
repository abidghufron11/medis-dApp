import React, { createContext, useContext, useState, useCallback, useEffect } from 'react'

const Web3Context = createContext(null)

export const useWeb3 = () => {
  const ctx = useContext(Web3Context)
  if (!ctx) throw new Error('useWeb3 must be used within Web3Provider')
  return ctx
}

export const Web3Provider = ({ children }) => {
  const [account, setAccount] = useState(null)
  const [isConnecting, setIsConnecting] = useState(false)
  const [balance, setBalance] = useState('0')
  const [network, setNetwork] = useState(null)
  const [error, setError] = useState(null)
  const [medBalance, setMedBalance] = useState('0')

  const connectWallet = useCallback(async () => {
    setIsConnecting(true)
    setError(null)
    try {
      if (!window.ethereum) {
        await new Promise(r => setTimeout(r, 1800))
        const demoAddress = '0x' + Array.from({length: 40}, () => Math.floor(Math.random() * 16).toString(16)).join('')
        setAccount(demoAddress)
        setBalance('2.4831')
        setMedBalance('1250.75')
        setNetwork({ name: 'MedChain Testnet', chainId: 1337 })
        return
      }
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' })
      setAccount(accounts[0])
      const bal = await window.ethereum.request({ method: 'eth_getBalance', params: [accounts[0], 'latest'] })
      setBalance((parseInt(bal, 16) / 1e18).toFixed(4))
      setMedBalance('0')
      const chainId = await window.ethereum.request({ method: 'eth_chainId' })
      setNetwork({ name: 'Ethereum', chainId: parseInt(chainId, 16) })
    } catch (err) {
      setError(err.message || 'Connection failed')
    } finally {
      setIsConnecting(false)
    }
  }, [])

  const disconnectWallet = useCallback(() => {
    setAccount(null)
    setBalance('0')
    setMedBalance('0')
    setNetwork(null)
  }, [])

  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', (accounts) => {
        if (accounts.length === 0) disconnectWallet()
        else setAccount(accounts[0])
      })
    }
  }, [disconnectWallet])

  const shortAddress = account ? account.slice(0, 6) + '...' + account.slice(-4) : null

  return (
    <Web3Context.Provider value={{
      account, shortAddress, balance, medBalance, network,
      isConnecting, error, connectWallet, disconnectWallet,
      isConnected: !!account,
    }}>
      {children}
    </Web3Context.Provider>
  )
}
