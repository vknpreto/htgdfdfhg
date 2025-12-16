import React, { useState } from 'react';
import './TestPaymentPage.css';

const TestPaymentPage = () => {
    const [step, setStep] = useState('form'); // form, processing, approved
    const [formData, setFormData] = useState({
        street: '',
        number: '',
        city: '',
        state: '',
        zip: '',
        cardName: '',
        cardNumber: '',
        expiry: '',
        cvv: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handlePayment = (e) => {
        e.preventDefault();
        setStep('processing');

        // Simulate payment processing
        setTimeout(() => {
            setStep('approved');
        }, 2000);
    };

    if (step === 'approved') {
        return (
            <div className="payment-page-container">
                <div className="payment-success">
                    <div className="success-icon">✓</div>
                    <h2 className="success-title">Pagamento Aprovado!</h2>
                    <p className="success-message">
                        Seu pedido foi confirmado com sucesso.<br />
                        Você receberá um email com os detalhes da compra.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="payment-page-container">
            <form onSubmit={handlePayment}>
                {/* Address Section */}
                <div className="payment-section">
                    <div className="payment-title">
                        <span>📍</span> Endereço de Entrega
                    </div>

                    <div className="form-row">
                        <div className="form-group" style={{ flex: 3 }}>
                            <label className="form-label">Rua</label>
                            <input
                                type="text"
                                name="street"
                                className="form-input"
                                placeholder="Nome da rua"
                                value={formData.street}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                        <div className="form-group" style={{ flex: 1 }}>
                            <label className="form-label">Número</label>
                            <input
                                type="text"
                                name="number"
                                className="form-input"
                                placeholder="123"
                                value={formData.number}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group form-col-half">
                            <label className="form-label">Cidade</label>
                            <input
                                type="text"
                                name="city"
                                className="form-input"
                                placeholder="Sua cidade"
                                value={formData.city}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                        <div className="form-group form-col-half">
                            <label className="form-label">Estado</label>
                            <input
                                type="text"
                                name="state"
                                className="form-input"
                                placeholder="SP"
                                value={formData.state}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">CEP</label>
                        <input
                            type="text"
                            name="zip"
                            className="form-input"
                            placeholder="00000-000"
                            value={formData.zip}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                </div>

                {/* Payment Section */}
                <div className="payment-section">
                    <div className="payment-title">
                        <span>💳</span> Dados do Pagamento
                    </div>

                    <div className="form-group">
                        <label className="form-label">Número do Cartão</label>
                        <input
                            type="text"
                            name="cardNumber"
                            className="form-input"
                            placeholder="0000 0000 0000 0000"
                            value={formData.cardNumber}
                            onChange={handleInputChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Nome Impresso no Cartão</label>
                        <input
                            type="text"
                            name="cardName"
                            className="form-input"
                            placeholder="COMO NO CARTAO"
                            value={formData.cardName}
                            onChange={handleInputChange}
                            required
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group form-col-half">
                            <label className="form-label">Validade</label>
                            <input
                                type="text"
                                name="expiry"
                                className="form-input"
                                placeholder="MM/AA"
                                value={formData.expiry}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                        <div className="form-group form-col-half">
                            <label className="form-label">CVV</label>
                            <input
                                type="text"
                                name="cvv"
                                className="form-input"
                                placeholder="123"
                                value={formData.cvv}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    className="btn-pay"
                    disabled={step === 'processing'}
                >
                    {step === 'processing' ? 'Processando...' : 'Pagar Agora'}
                </button>
            </form>
        </div>
    );
};

export default TestPaymentPage;
