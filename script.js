// ============================================
// PORTFOLIO DE FATOU FALL - DATA ANALYST
// ============================================

// 📊 LISTE DES PROJETS
const projects = [
    {
    title: "Analyse SARIMA - Prévisions Ventes SuperStore (2019-2022)",
    description: "Projet complet de prévision des ventes utilisant la méthodologie Box-Jenkins. Étapes : 1) Préparation et exploration des données (48 mois), 2) Tests de stationnarité ADF (validation d=1), 3) Identification via ACF/PACF, 4) Estimation de 8 modèles ARIMA/SARIMA, 5) Sélection par critères AIC/BIC, 6) Validation des résidus (tests Ljung-Box et normalité), 7) Prévisions hors-échantillon sur 2022. Modèle final SARIMA(1,1,1)(1,1,0)12 validé statistiquement.",
    tech: [
        "Stata", 
        "Séries Temporelles", 
        "Modélisation SARIMA", 
        "Tests de Stationnarité", 
        "ACF/PACF", 
        "Box-Jenkins", 
        "Prévisions",
        "Validation Modèle",
        "Analyse Résiduelle"
    ],
    files: [
        { 
            name: "Prévision des Ventes SuperStore ", url: "https://drive.google.com/drive/folders/13UPAMT5I5bNF2t6yvy6h3UoxDjGKTdEm"
        }
    ]
},
    {
        title: "Dashboard Power BI - Analyse des Ventes",
        description: "Projet d'analyse complète des ventes : chargement de données sur PostgreSQL, création de KPIs, colonnes calculées et visualisations interactives dans Power BI. Étude des tendances de vente, comportement client et variations saisonnières.",
        tech: ["Power BI", "PostgreSQL", "SQL", "DAX", "Visualisation"],
        files: [
            { name: "Power BI Analyse des Ventes", url: "https://drive.google.com/drive/folders/1PihVnDbGqV-51Fl04QA_fVvR8noQd3Tt" }
        ]
    },
    {
        title: "Analyse Économétrique PIB et Consommation",
        description: "Analyse de séries temporelles sur la relation entre le PIB et la consommation des ménages. Modélisation, estimation et interprétation des résultats à partir de données annuelles. Tests de stationnarité et validation des modèles.",
        tech: ["Stata", "Économétrie", "Séries temporelles", "Analyse statistique"],
        files: [
            { 
                name: "PIB et la consommation des ménages", 
                url: "https://drive.google.com/drive/folders/1QQJUt4_ZKKmEs9xBzs9EuIz6AyD8amkD" 
            }
        ]
    },
    {
    title: "Machine Learning - Prédiction de Souscription Bancaire",
    description: "Projet complet d'apprentissage statistique pour prédire la souscription aux dépôts bancaires. Pipeline complet de data science : exploration des données (41K observations), traitement du déséquilibre des classes (SMOTE), feature engineering, comparaison de 3 algorithmes (Logistic Regression, Random Forest, XGBoost), validation temporelle. Modèle final Logistic Regression avec recall de 81.2% atteignant l'objectif business. Analyse ROI démontrant un gain de 22% vs ciblage aléatoire.",
    tech: [
        "Python", 
        "Scikit-learn", 
        "Pandas", 
        "Machine Learning", 
        "SMOTE", 
        "Feature Engineering", 
        "Modélisation Prédictive",
        "Business Analytics",
        "ROI Analysis",
        "Cross-validation"
    ],
    files: [
        { 
            name: "Prédiction de Souscription Bancaire", 
            url: "https://drive.google.com/drive/folders/1JoD74tI-ZDarQwOce-0UwtXyh-dFZAQv" 
        }
    ]
},
    {
    title: "Analyse Business Intelligence - E-commerce Retail (Power BI + PostgreSQL)",
    description: "Projet complet d'analyse BI d'un e-commerce UK (2010-2011). Importation et structuration des données dans PostgreSQL, nettoyage et transformation dans Power BI, création de KPIs (CA : 10M€, 5M produits vendus), visualisations interactives. Identification des produits les plus rentables, analyse de la répartition géographique (UK: 84%), détection des tendances saisonnières, segmentation des clients VIP. Dashboard interactif avec insights stratégiques pour prise de décision.",
    tech: [
        "Power BI", 
        "PostgreSQL", 
        "DAX", 
        "Business Intelligence", 
        "Data Visualization", 
        "KPIs", 
        "Analyse Retail",
        "Dashboard Interactif",
        "ETL"
    ],
    files: [
        { 
            name: "Dashboard Power BI pbix", 
            url: "https://drive.google.com/drive/folders/1ACInEm0HJB7rL0NjwS_-5eUdfkUySGc0"
        }
    ]
},
{
    title: "Analyse des Série Chronologique BRVMC - Modélisation ARIMA-GARCH",
    description: "Projet complet d'analyse de série temporelle financière (BRVMC) avec tests de stationnarité (Dickey-Fuller, Phillips-Perron), identification des ordres via ACF/PACF, estimation de 10 modèles ARIMA, comparaison via critères AIC/BIC, modélisation GARCH(1,1) pour l'hétéroscédasticité conditionnelle. Tests des résidus (Ljung-Box), validation du modèle optimal ARIMA(3,1,1) avec composantes SARIMA pour saisonnalité. Prévisions sur 900 jours.",
    tech: [
        "Stata", 
        "Séries Temporelles", 
        "ARIMA", 
        "GARCH", 
        "Tests de Stationnarité", 
        "ACF/PACF", 
        "Box-Jenkins",
        "Modélisation Financière",
        "Prévisions"
    ],
    files: [
        { 
            name: "Analyse Complet", 
            url: "https://drive.google.com/drive/folders/1eXpuy9eB9h_ilLonnqJZJ1Hz2HM7mPUo" 
        }
    ]
}
];

// ============================================
// FONCTIONS
// ============================================

/**
 * Affiche tous les projets dans la page
 */
function displayProjects() {
    const container = document.getElementById('projectsContainer');
    
    // Vider le conteneur
    container.innerHTML = '';
    
    // Pour chaque projet, créer une carte
    projects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        
        // Créer les badges de technologies
        const techTags = project.tech.map(tech => 
            `<span class="tech-tag">${tech}</span>`
        ).join('');
        
        // Créer les liens de fichiers téléchargeables
        const fileLinks = project.files.map(file => 
            `<a href="${file.url}" download class="file-link">
                <i class="fas fa-download"></i> ${file.name}
            </a>`
        ).join('');
        
        // Construire le HTML de la carte
        projectCard.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="project-tech">${techTags}</div>
            <div class="project-files">${fileLinks}</div>
        `;
        
        // Ajouter la carte au conteneur
        container.appendChild(projectCard);
    });
}

/**
 * Met à jour l'année en cours dans le footer
 */
function updateFooter() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

/**
 * Initialise l'application quand la page est chargée
 */
function init() {
    displayProjects();
    updateFooter();
    
    console.log('✅ Portfolio chargé avec succès !');
    console.log(`📊 Nombre de projets : ${projects.length}`);
}

// ============================================
// LANCEMENT DE L'APPLICATION
// ============================================

// Attendre que le DOM soit complètement chargé
document.addEventListener('DOMContentLoaded', init);

// Exporter les fonctions si nécessaire (pour la console)
window.displayProjects = displayProjects;