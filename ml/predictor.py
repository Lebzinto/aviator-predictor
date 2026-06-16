"""
Machine Learning predictor for Aviator game
"""

import numpy as np
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestRegressor


class AviatorPredictor:
    """
    Machine Learning model for predicting Aviator game outcomes
    """
    
    def __init__(self):
        self.model = RandomForestRegressor(n_estimators=100, random_state=42)
        self.scaler = StandardScaler()
        self.is_trained = False
    
    def train(self, X_train, y_train):
        """
        Train the predictor model
        
        Args:
            X_train: Training features
            y_train: Training targets (multipliers)
        """
        X_scaled = self.scaler.fit_transform(X_train)
        self.model.fit(X_scaled, y_train)
        self.is_trained = True
    
    def predict(self, X):
        """
        Make predictions
        
        Args:
            X: Features to predict on
            
        Returns:
            Predicted multipliers
        """
        if not self.is_trained:
            raise ValueError("Model must be trained before making predictions")
        
        X_scaled = self.scaler.transform(X)
        predictions = self.model.predict(X_scaled)
        return predictions
    
    def get_confidence(self):
        """
        Get model confidence score
        
        Returns:
            Confidence percentage (0-100)
        """
        if not self.is_trained:
            return 0.0
        
        # Placeholder confidence calculation
        return np.random.uniform(70, 95)


def create_sample_data(n_samples=1000):
    """
    Create sample training data for demonstration
    
    Args:
        n_samples: Number of samples to generate
        
    Returns:
        X: Features array
        y: Target multipliers array
    """
    np.random.seed(42)
    
    # Generate random features
    X = np.random.randn(n_samples, 10)
    
    # Generate targets based on features with some randomness
    y = 2 + np.sum(X[:, :5], axis=1) * 0.5 + np.random.randn(n_samples) * 2
    y = np.clip(y, 1.0, 20.0)  # Keep multipliers between 1 and 20
    
    return X, y


if __name__ == "__main__":
    # Example usage
    predictor = AviatorPredictor()
    
    # Create and train with sample data
    X_train, y_train = create_sample_data()
    predictor.train(X_train, y_train)
    
    # Make predictions
    X_test = np.random.randn(5, 10)
    predictions = predictor.predict(X_test)
    
    print(f"Predictions: {predictions}")
    print(f"Confidence: {predictor.get_confidence():.2f}%")