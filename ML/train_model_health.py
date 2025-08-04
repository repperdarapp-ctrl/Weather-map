import numpy as np
import pandas as pd
from xgboost import XGBClassifier
import joblib
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.metrics import classification_report

df = pd.read_csv("dataset_health.csv")

features = ["Temperature","Humidity","PM2_5","PM10","NO2","SO2","CO"]
target = "Air Quality"

le = LabelEncoder()
df[target] = le.fit_transform(df[target])
df = df.dropna(subset=features+[target])
x = df[features]
y = df[target].astype(int)

scaler = StandardScaler()
x_scaled = scaler.fit_transform(x)

x_train, x_test, y_train, y_test = train_test_split(
    x_scaled, y , test_size=0.2, random_state=42 , stratify=y 
)

model = XGBClassifier(
    objective = "multi:softprob",
    num_class = len(np.unique(y)),
    eval_metric = "mlogloss",
    random_state = 42,
    max_depth = 6,
    n_estimators = 200
    )
model.fit(x_train,y_train)

y_pred = model.predict(x_test)
label_names = le.classes_.tolist()
print(classification_report(y_test, y_pred,target_names=label_names))

joblib.dump(model, "health_model.pkl")
joblib.dump(le,"health_label.pkl")
joblib.dump(scaler,"health_scaler.pkl")
