import axios, {
  AxiosRequestConfig,
  AxiosError,
  AxiosInstance,
  CancelTokenSource,
} from "axios";

export const cancelTokenSources: CancelTokenSource[] = [];

// Function to create an Axios instance
const createAxiosInstance = (
  baseUrl: string,
  tokenKey: string = "sctk"
): AxiosInstance => {
  const instance = axios.create({
    baseURL: baseUrl,
    headers: {
      "Content-Type": "application/json",
    },
  });

  // Common interceptor setup
  instance.interceptors.request.use(
    (config: any) => {
      const token = sessionStorage.getItem(tokenKey) || "null";
      config.headers["Authorization"] = `Bearer ${token}`;
      config.headers["TenantId"] = process.env.NEXT_PUBLIC_TENANT_ID;

      const source = axios.CancelToken.source();
      config.cancelToken = source.token;
      cancelTokenSources.push(source);

      return config;
    },
    (error: AxiosError) => Promise.reject(error)
  );

  return instance;
};

const createBlogAxiosInstance = (baseUrl: string): AxiosInstance => {
  const instance = axios.create({
    baseURL: baseUrl,
    maxBodyLength: Infinity,
    headers: {
      Cookie: "nfdbrandname=bluehost",
    },
  });
  return instance;
};

// Wrapper function to create CRUD operations
const createFetchWrapper = (instance: AxiosInstance) => ({
  get: (url: string, config?: AxiosRequestConfig) => instance.get(url, config),
  post: (url: string, data?: any, config?: AxiosRequestConfig) =>
    instance.post(url, data, config),
  patch: (url: string, data?: any, config?: AxiosRequestConfig) =>
    instance.patch(url, data, config),
  put: (url: string, data?: any, config?: AxiosRequestConfig) =>
    instance.put(url, data, config),
  delete: (url: string, config?: AxiosRequestConfig) =>
    instance.delete(url, config),
});

// Creating Axios instances
const authAxiosInstance = createAxiosInstance(
  `${process.env.NEXT_PUBLIC_AUTH_SERVICE_URL}sla/client/auth`
);
const authUserAxiosInstance = createAxiosInstance(
  `${process.env.NEXT_PUBLIC_AUTH_SERVICE_URL}sla/user/auth`
);
const userProfileAxiosInstance = createAxiosInstance(
  `${process.env.NEXT_PUBLIC_AUTH_SERVICE_URL}sla/client/auth`
);
const userAxiosInstance = createAxiosInstance(
  `${process.env.NEXT_PUBLIC_USER_SERVICE_URL}sla/user/client/customer/`
);
const faqAxiosInstance = createAxiosInstance(
  `${process.env.NEXT_PUBLIC_USER_SERVICE_URL}sla/faq/`
);
const faqPlaAxiosInstance = createAxiosInstance(
  `${process.env.NEXT_PUBLIC_PLA_USER_SERVICE_URL}faq/`
);
const studentAxiosInstance = createAxiosInstance(
  `${process.env.NEXT_PUBLIC_USER_SERVICE_URL}sla/student/invite/`
);
const sponsorAxiosInstance = createAxiosInstance(
  `${process.env.NEXT_PUBLIC_USER_SERVICE_URL}sla/student/`
);
const loanAxiosInstance = createAxiosInstance(
  process.env.NEXT_PUBLIC_LOAN_SERVICE_URL + "sla/applicant/loan/"
);
const universityAxiosInstance = createAxiosInstance(
  process.env.NEXT_PUBLIC_UNIVERSITY_SERVICE_URL + "sla/university/"
);
const institutionAxiosInstance = createAxiosInstance(
  `${process.env.NEXT_PUBLIC_AUTH_SERVICE_URL}sla/institution/`
);
const countriesAxiosInstance = createAxiosInstance(
  process.env.NEXT_PUBLIC_INSTITUTION_SERVICE_URL + ""
);
const kycAxiosInstance = createAxiosInstance(
  `${process.env.NEXT_PUBLIC_AUTH_SERVICE_URL}sla/kyc/`
);
const requiredDocumentInstance = createAxiosInstance(
  `${process.env.NEXT_PUBLIC_AUTH_SERVICE_URL}sla/`
);
const blogInstance = createBlogAxiosInstance(
  `${process.env.NEXT_PUBLIC_BLOGS_BASEURL}`
);

const iwdAxiosInstance = createAxiosInstance(
  `${process.env.NEXT_PUBLIC_PLA_USER_SERVICE_URL}contactdetail/send-personal-mail`
);

// Creating fetch wrappers
const fetchAuthWrapper = createFetchWrapper(authAxiosInstance);
const fectAuthUserWrapper = createFetchWrapper(authUserAxiosInstance);
const fetchUserProfileWrapper = createFetchWrapper(userProfileAxiosInstance);
const fetchUserWrapper = createFetchWrapper(userAxiosInstance);
const fetchStudentWrapper = createFetchWrapper(studentAxiosInstance);
const fetchSponsorWrapper = createFetchWrapper(sponsorAxiosInstance);
const fetchLoanWrapper = createFetchWrapper(loanAxiosInstance);
const fetchUniversityWrapper = createFetchWrapper(universityAxiosInstance);
const fetchInstitutionWrapper: any = createFetchWrapper(
  institutionAxiosInstance
);
const fetchCountriesWrapper = createFetchWrapper(countriesAxiosInstance);
const fetchKYCWrapper = createFetchWrapper(kycAxiosInstance);
const fetchSponrInviteListWrapper = createFetchWrapper(userAxiosInstance);
const fetchRequiredDocumentWrapper = createFetchWrapper(
  requiredDocumentInstance
);
const fetchFAQWrapper = createFetchWrapper(faqAxiosInstance);
const fetchPlaFAQWrapper = createFetchWrapper(faqPlaAxiosInstance);
const fetchBlogWrapper = createFetchWrapper(blogInstance);

export {
  fetchAuthWrapper,
  fectAuthUserWrapper,
  fetchUserProfileWrapper,
  fetchUserWrapper,
  fetchStudentWrapper,
  fetchSponsorWrapper,
  fetchLoanWrapper,
  fetchUniversityWrapper,
  fetchInstitutionWrapper,
  fetchCountriesWrapper,
  fetchKYCWrapper,
  fetchSponrInviteListWrapper,
  fetchRequiredDocumentWrapper,
  fetchFAQWrapper,
  fetchPlaFAQWrapper,
  fetchBlogWrapper,
};
