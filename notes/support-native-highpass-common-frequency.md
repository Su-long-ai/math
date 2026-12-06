# Common-frequency diagonal of the true growing-native high-pass average

This identifies what the existing [growing-native high-pass proof](https://github.com/Su-long-ai/math/blob/0fb64e3fe040d84146978863bede7c4ace19e578/notes/support-growing-native-score-highpass.md) actually certifies. It works on its same actual conductor and exact level, genuine early scores and weights, and private rational-word mask. For each fixed calibration the common-frequency Fourier part is an explicitly defined physical convolution, whether or not any other part is large. The existing **averaging certificate** for the lower can be achieved entirely by this common-frequency part; subtracting it leaves only a small bound for the *average*, not for individual frozen calibrations. In particular this is not the claim that every high-pass signed test has no off-diagonal surplus and is not an unrestricted scalar result.

## 1. Exact on each actual edge, with arbitrary literal holes left in place

Retain the source notation: \(D\mid t\ne0\), \(q\mid D\), \(a=f(u_E)-f(y_F)\), \(b=f(u_F)-f(y_E)\), both native units, and \(a-b=S_E-S_F\) on the real unreordered axes. For a primitive local score modulation \(c\in\mathbb F_q^\times\) put \(P_c=\Pi K_c\), where \(K_c(z)=\chi_q(z)e_q(cz)\) and \(\Pi\) deletes the preannounced Fourier set \(\mathcal B_q\), of size \(m_q\le q^\epsilon\), \(\epsilon<1/2\). The normalized local Fourier coefficient is zero outside \(\Lambda_{q,c}=\mathbb F_q\setminus(\mathcal B_q\cup\{c\})\) and has modulus \(q^{-1/2}\) on \(\Lambda_{q,c}\) by the Gauss transform. Thus the *true* \(\xi=\eta\) contribution to the edge kernel is
\[
 \mathcal D_{q,c}(a-b)
       =\frac1q\sum_{\xi\in\Lambda_{q,c}}e_q(\xi(a-b))
       =1_{a=b}-\frac1q\sum_{\xi\in\mathcal B_q\cup\{c\}}e_q(\xi(a-b)).
 \tag{1}
\]
This is an identity before any edge sum, not a quadratic form justified only by an independent two-shore mask. In the CRT score expansion the **whole common frequency** \(\xi=\eta\bmod D\) is exactly the product of (1) over \(q\mid D\). Arbitrary exact physical repeats/undefined rational terms may be omitted identically in the full and common-frequency expressions. (There is a different subtraction in §3 which removes equality at *every individual factor*.)

For each \(q\mid D\) the existing physical affine score intervals constrain \(S_E,S_F\) to the same support of cardinality \(O(q^{1-\epsilon}/k^2)\). On this support (1) has diagonal \(1-O((m_q+1)/q)\), uniformly in even the frozen \(c\). The absolute off-diagonal row sum is \(O(k^{-2})\) and the same holds for columns. The tensor of these kernels therefore has diagonal \(1-O(kP^{-1+\epsilon})\) and absolute off-diagonal row/column sums \(O(k^{-1})\), where \(P=\exp\sqrt{\log n}\). This is on the original narrow physical supports; no field-complete or arbitrary spectral weights were substituted.

## 2. The proven primitive average is already attained by the common-frequency part

First take the pure angular version \(R=1\). For an actual group \((D,t)\), write \(b_z\) for its actual row mass at \(z=S\bmod D\), \(J=\sum_z b_z^2\). The common-frequency expression on the original remaining live pairs has real part \(J+O(J/k+LB)\), where \(B\) is the original group width. The \(LB\) allowance is exactly the repeat/undefined-word cost **inside** the score co-bin of the existing proof, not a new bound outside it. In fact the complex difference between the primitive average of the whole kernel and that of the common-frequency contribution is \(O(J/k)\): on the same physical score diagonal both integrands average to \(1-O(kP^{-1+\epsilon})\); away from it use the absolute tensor row-sum comparison of (1) and the already-proved covariance comparison of the full kernel, including the arbitrary shared private mask. For any such mask the upper bound for the off-diagonal absolute sum is still \(O(J/k)\) by \(2b_z b_w\le b_z^2+b_w^2\). No control of the exact physical holes away from that diagonal is needed.

The same conclusion holds for the mixed \(R\) phase with the exact raw gauges in that proof. Average \(B_0\) before \(\lambda\) to select the unique real native slope and pay \(1/\varphi(R)\) on every living edge. Average \(A_0\) to get the genuine primitive \(\prod_{q\mid R}\tau_q(h_E-h_F)\). At \(h_E=h_F\bmod R\) the remaining horizontal phase is exactly one; otherwise it has absolute value one. Now \(z\) is the actual joint \((h\bmod R,S\bmod D)\) bin. Both tensor kernels (full primitive score covariance, or the whole score common-frequency diagonal) have the same \(1-o(1)\) joint diagonal and \(O(k^{-1})\) absolute off-diagonal row and column sums. Accordingly, for the same real \((D,t)\) weights,
\[
 \begin{split}
 \mathbb E_{\rm primitive}(\text{whole signed sum})
   &= \frac{J_{\rm live}+O(J/k)}{\varphi(R)},\\
 \mathbb E_{\rm primitive}(\text{whole score frequency diagonal})
   &= \frac{J_{\rm live}+O(J/k)}{\varphi(R)},\\
 \mathbb E_{\rm primitive}(\text{difference})
   &= O\!\left(\frac{J}{k\varphi(R)}\right).
 \end{split}                                                    \tag{2}
\]
Here \(J_{\rm live}\) is the actual surviving **joint-bin** pair mass before any phase factors, hence \(J-O(LB)\le J_{\rm live}\le J\). The lower's condition \(B\gg L D^{1-\epsilon}R\), with its fixed power slack, makes \(J_{\rm live}\sim J\) by its original Jensen bound. Formula (2) holds also after both sides are summed with the same external factor \(D\). The usual polynomial box approximation costs the same as in the original proof (both averaged kernels are uniformly bounded); it does not turn a signed average into an estimate for each frozen \(c\). Thus the known primitive/high-pass averaging proves nothing of the order of its lower after deleting \(\xi=\eta\bmod D\), even though it deleted early local lines on both ports. Further using this route requires a real estimate or a new positive supplier for the common-frequency-complement term.

## 3. Removing equality at each prime leaves a concrete parity twist, not an automatic upper

Now restrict to the single excluded frequency \(\mathcal B_q=\{0\}\) and the pure angular \(R=1\) version. At each \(q\) let the local frequency-off-diagonal word be
\[
     W_{q,c}(a,b)=P_c(a)\overline{P_c(b)}-\mathcal D_{q,c}(a-b).
\]
Taking the product of these differences requires \(\xi_q\ne\eta_q\) for **every** \(q\mid D\), a stronger local exclusion than deleting just the whole common-frequency term. For uniform \(c\ne0\), exact evaluation on the same two native unit score operands gives
\[
 q\,\mathbb E_c W_{q,c}(a,b)=
 \begin{cases}
      (q-3)/(q-1), & a=b,\\[2pt]
      -(q\,\chi_q(ab)+3)/(q-1),&a\ne b .
 \end{cases}                                                     \tag{3}
\]
Indeed the original covariance is \(\chi_q(ab)\tau_q(a-b)-2/(q-1)+1/q\), while (1) averages to \(1_{a=b}-1/q-\tau_q(a-b)/q\). Their difference proves (3). The nonprincipal averages here are actual primitive coefficients, over the same residue law as the original source, not a new Haar sign assumption.

With the same external conductor factor \(D\), (3) implies that this componentwise-centered average is exactly the original unshifted angular compound twisted by
\[
                    (-1)^{\,\omega(\gcd(D,S_E-S_F))}
\]
up to \(O(k/P)\) per unit of genuine physical pair mass, on its same original live mask. To see the sign, the product in (3) is uniformly within \(O(k/P)\) of \(\prod_{q\mid D}\chi_q(ab)\,(2\,1_{q\mid S_E-S_F}-1)\), while the original unshifted normalized angular compound is \((-1)^k\prod_{q\mid D}\chi_q(ab)\). For \(S_E=S_F\) use \(\gcd(D,0)=D\); the formula includes this branch. The whole CRT measure is unchanged and the absolute error is summed against the original \(B^2\) dyad weight, with no extra \(D\) because it has already been used in (3). This produces a definite incumbent signed arithmetic statistic to study: it is **not** a generic small-pointwise complement after external conductor normalization, and neither the existing projection nor (3) supplies an upper or a lower for its signed average on all actual pairs.

[Finite regression](../experiments/check_support_native_highpass_common_frequency.js) computes the actual one-prime Fourier coefficients from the original quadratic score kernel, checks the exact common-frequency edge kernel and primitive mean in (3), and checks the two-prime parity orientation on a fixed finite field product.
