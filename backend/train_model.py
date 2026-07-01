import pandas as pd
import joblib
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.ensemble import RandomForestClassifier

# Load Dataset
df = pd.read_csv("data/WA_Fn-UseC_-HR-Employee-Attrition.csv")

# Drop unnecessary columns
for col in ["EmployeeCount", "Over18", "StandardHours"]:
    if col in df.columns:
        df.drop(columns=col, inplace=True)

# Encode every non-numeric column
encoders = {}

for col in df.columns:
    if not pd.api.types.is_numeric_dtype(df[col]):
        le = LabelEncoder()
        df[col] = le.fit_transform(df[col].astype(str))
        encoders[col] = le

# Features & Target
X = df.drop("Attrition", axis=1)
y = df["Attrition"]

# Split
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

# Train Model
model = RandomForestClassifier(
    n_estimators=100,
    random_state=42
)

model.fit(X_train, y_train)

# Accuracy
accuracy = model.score(X_test, y_test)

print("Accuracy:", accuracy)

# Save
joblib.dump(model, "model/model.pkl")
joblib.dump(encoders, "model/encoders.pkl")

print("✅ Model Saved Successfully")