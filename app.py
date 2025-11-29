import streamlit as st
import google.generativeai as genai
from PIL import Image

# --- PAGE CONFIGURATION ---
st.set_page_config(
    page_title="GrandPal",
    page_icon="👴",
    layout="centered"
)

# --- CUSTOM CSS FOR ACCESSIBILITY (Large Fonts & Warning Box) ---
st.markdown("""
    <style>
    .big-font {
        font-size:20px !important;
    }
    .stTextArea textarea {
        font-size: 18px !important;
    }
    .stButton button {
        font-size: 20px !important;
        padding: 10px 24px;
    }
    .warning-box {
        background-color: #fff3cd;
        padding: 15px;
        border-radius: 5px;
        border-left: 5px solid #ffc107;
        margin-bottom: 20px;
        color: #856404;
    }
    </style>
    """, unsafe_allow_html=True)

# --- SIDEBAR: API KEY SETUP ---
st.sidebar.header("⚙️ Setup")
st.sidebar.info("To protect your privacy, please enter your Google API Key below.")
api_key = st.sidebar.text_input("Enter Google API Key", type="password")

# --- MAIN APP UI ---
st.title("👴 GrandPal")
st.subheader("Your smart companion for the digital world.")
st.write("---")

if not api_key:
    st.warning("⚠️ Please enter your Google API Key in the sidebar to start GrandPal.")
    st.stop()

# --- CONNECT TO THE AI ---
try:
    genai.configure(api_key=api_key)
    
    # Priority list (Includes the one that worked for you)
    priority_models = [
        'gemini-2.5-flash',       # Confirmed working
        'models/gemini-2.5-flash',
        'gemini-1.5-flash',       # Stable fallback
        'models/gemini-1.5-flash',
        'gemini-1.5-pro',
        'models/gemini-1.5-pro'
    ]
    
    model = None
    connected_name = ""
    
    # Auto-connect logic: Try models in order until one works
    for m in priority_models:
        try:
            test_model = genai.GenerativeModel(m)
            if test_model:
                model = test_model
                connected_name = m
                break
        except:
            continue
            
    if not model:
        st.error("Could not find a working model. Please check your API key permissions.")
        st.stop()
        
    st.sidebar.success(f"Connected to: {connected_name}")

except Exception as e:
    st.error(f"Error configuring API: {e}")
    st.stop()

# --- TABS FOR 4 FEATURES ---
tab1, tab2, tab3, tab4 = st.tabs([
    "🛡️ Scam Shield", 
    "📝 Simplifier", 
    "✍️ Reply Writer", 
    "💊 Pill Pal"
])

# --- FEATURE 1: SCAM SHIELD (IMAGE) ---
with tab1:
    st.markdown("### Is this message safe?")
    st.write("Upload a screenshot of a text, email, or website.")
    
    uploaded_file = st.file_uploader("Choose screenshot...", type=["jpg", "jpeg", "png"], key="scam_upload")
    
    if uploaded_file is not None:
        image = Image.open(uploaded_file)
        st.image(image, caption='Your Screenshot', use_container_width=True)
        
        if st.button("Check Safety 🛡️", type="primary"):
            with st.spinner("GrandPal is analyzing... 👓"):
                try:
                    prompt = """
                    You are GrandPal, a protective AI assistant for seniors.
                    Analyze this image. 
                    1. VERDICT: DANGEROUS 🔴, CAUTION 🟡, or SAFE 🟢.
                    2. EXPLANATION: Simple, non-technical reason why.
                    3. ACTION: What exactly should they do?
                    """
                    response = model.generate_content([prompt, image])
                    st.markdown(f"<div class='big-font'>{response.text}</div>", unsafe_allow_html=True)
                except Exception as e:
                    st.error(f"Error: {e}")

# --- FEATURE 2: JARGON SIMPLIFIER (TEXT) ---
with tab2:
    st.markdown("### Confused by technical text?")
    st.write("Paste the confusing message here.")
    
    user_text = st.text_area("Paste text here...", height=150)
    
    if st.button("Explain Simply 🗣️"):
        if user_text:
            with st.spinner("Translating to human-speak... 🤔"):
                try:
                    prompt = f"""
                    Translate this technical text into a fun, simple analogy (like a shop, library, or house) for a senior.
                    Text: "{user_text}"
                    """
                    response = model.generate_content(prompt)
                    st.markdown(f"<div class='big-font'>{response.text}</div>", unsafe_allow_html=True)
                except Exception as e:
                    st.error(f"Error: {e}")

# --- FEATURE 3: SMART REPLY WRITER ---
with tab3:
    st.markdown("### Need help writing a message?")
    
    col1, col2 = st.columns(2)
    with col1:
        recipient = st.text_input("Who is this for?", placeholder="e.g., Grandson")
    with col2:
        tone = st.selectbox("Tone", ["Warm ❤️", "Formal 👔", "Short ⚡"])
        
    topic = st.text_area("What do you want to say?", placeholder="e.g., Thanks for the flowers.")
    
    if st.button("Draft Message ✍️"):
        if topic and recipient:
            with st.spinner("Writing... 💌"):
                try:
                    prompt = f"""
                    Draft 3 text messages for a senior to send.
                    - To: {recipient}
                    - Topic: {topic}
                    - Tone: {tone}
                    Make them sound natural.
                    """
                    response = model.generate_content(prompt)
                    st.info(response.text)
                except Exception as e:
                    st.error(f"Error: {e}")

# --- FEATURE 4: PILL PAL (MEDICINE READER) ---
with tab4:
    st.markdown("### Read Medicine Label")
    st.markdown("""
        <div class='warning-box'>
        ⚠️ <b>Safety First:</b> I am an AI, not a doctor. I might misread blurry text. 
        Always double-check with a professional before taking new medicine.
        </div>
    """, unsafe_allow_html=True)
    
    med_file = st.file_uploader("Upload medicine photo...", type=["jpg", "jpeg", "png"], key="pill_upload")
    
    if med_file is not None:
        med_img = Image.open(med_file)
        st.image(med_img, width=300)
        
        if st.button("Read Label 💊", type="primary"):
            with st.spinner("Reading tiny text... 🧐"):
                try:
                    prompt = """
                    You are a helpful vision assistant for a senior citizen. 
                    Look at this medicine container or label.
                    
                    Identify and summarize in LARGE, CLEAR text:
                    1. 💊 Name of the medicine.
                    2. 🩺 Purpose (What is it usually for? Keep it simple).
                    3. 📋 Key Instructions (Dosage, with food/without food).
                    4. ⚠️ Important Warnings.
                    
                    If you cannot read the label clearly, say "The image is too blurry, please try again."
                    """
                    response = model.generate_content([prompt, med_img])
                    st.markdown(f"<div class='big-font'>{response.text}</div>", unsafe_allow_html=True)
                except Exception as e:
                    st.error(f"Error: {e}")

# --- FOOTER ---
st.write("---")
st.markdown("*Built with ❤️ for the Golden Generation*")