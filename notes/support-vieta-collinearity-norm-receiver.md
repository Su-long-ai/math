# A cubic rational norm label reads a true Vieta transition

On the actual pure-cube matching of the [three-bank CM comparison](https://github.com/Su-long-ai/math/blob/39b52883da820b3a3b77b9dc30109548e5a6805f/notes/original-three-bank-elliptic-matching-contact.md), one low-degree rational invariant of a transition gives a divisor-subpower exact receiver at its genuine lag. Independently, its old residue and the real first jet jointly determine a short menu of all four actual raw residues. This is not a supplied *global* short menu, and is not forced by equality of the full nonzero point at a fresh place. **Unrestricted scalar \(E_8\) remains open.**

## 1. The actual Vieta quotient

Let \(P=(x,y),Q=(X,Y)\) be the two genuine raw pairs with scores \(a=x^3+y^3,\ b=X^3+Y^3\), both positive, and actual \(t=a-b\ne0\). Put \(u=x-X,\ v=y-Y,\ W=u^3+v^3\). Use the literal Vieta third point on the score line, with \(W\ne0\):
\[
 R=\lambda P+(1-\lambda)Q,\quad
 S=a(R)=\lambda a+(1-\lambda)b=b+\lambda t,\quad
 r=2\lambda-1=-\frac{3((x+X)u^2+(y+Y)v^2)}{W}.
\]
Inside the live old comparisons this is the same physical \(R\), with its own nonzero rational score and unit denominator at the old places considered. Define the exact rational number
\[
          \Psi(P,Q)=9b(1-\lambda+\lambda^2)+(1+\lambda)^3 t.
 \tag{1}
\]
It is also \(9a(1-\lambda+\lambda^2)-(2-\lambda)^3t\); thus \(\Psi\) is unchanged by reversing the two physical pairs and their true lag.

To see the genuine origin of (1), write \(\mu=1-\lambda,\ A=\lambda\sqrt[3]{a},\ B=\mu\sqrt[3]{b},\ C=\sqrt[3]{S}\). The fixed Fermat-to-Weierstrass map \([x:y:z]\mapsto[12z:36(x-y):x+y]\) is projectively linear. For the three normalized points with any cube-root assignments, their collinearity determinant is, up to the nonzero fixed linear change and the original raw determinant, the **specific** form \(C-\omega^i A-\omega^j B\), after a common rotation. This follows directly by subtracting \(\lambda\) times the first row and \(\mu\) times the second row from the last row of the projective determinant, using the genuine raw Vieta coordinates. The elementary norm identity
\[
 \prod_{0\le i,j<3}(C-\omega^i A-\omega^j B)
     =(C^3-A^3-B^3)^3-27A^3B^3C^3
     =(\lambda\mu)^3t^2\,\Psi
 \tag{2}
\]
is obtained by first multiplying over \(j\) (the cube difference), then using \((U+V+W)(U+\omega V+\omega^2W)(U+\omega^2V+\omega W)=U^3+V^3+W^3-3UVW\), or by expansion. For the second equality use \(S-\lambda^3a-\mu^3b=\lambda\mu(3b+(1+\lambda)t)\). Formula (2) is for the entire nine-assignment multiset, irrespective of dependence of score classes. The definition (1) makes sense even at \(\lambda\mu=0\); there one must not infer faithful group-origin detection from the identically zero collinearity product of repeated points.

In particular at a good prime away from the named rational denominators and the raw determinant, if the normalized triple is affine and **some** sum of the three assigned branches reduces to \(O\), its projective determinant vanishes. This necessity holds also for a repeated point (the determinant then already vanishes); the converse needs the usual geometric distinctness or tangent conditions. At a prime not dividing \(t\lambda\mu\) or their denominators, it follows that the numerator of \(\Psi\) is divisible by the prime. This is only a test for a single branch reducing to the origin, not for two nonzero full points reducing to one another. At an inert live old \(p>3\), \(a\equiv b\equiv s\ne0\bmod p\) and \(p\mid t\); (1) is a unit because \(1-\lambda+\lambda^2\) has no zero there.

## 2. Exact fixed-\((t,\Psi)\) receiver with no roots or conductor given

Suppose \(t\) and the **value** \(\Psi=U/V\) are given, \(V>0,\ \gcd(U,V)=1\). Write \(\lambda=c/d,\ d>0,\ \gcd(c,d)=1\), and \(D_*=c^2-cd+d^2>0\) (this is an exact positive norm, not the old conductor). All these rational labels have polynomial height for actual raw pairs. The defining equation is
\[
        U d^3=9 V b\,dD_*+Vt(c+d)^3 .
\]
As \(b\) is a true integer, reduction modulo \(d\) gives \(d\mid Vt\). Also \(\gcd(d,D_*)=1\), and \((c+d)^3\equiv3d^2(2c-d)\bmod D_*\). Reducing and squaring therefore gives
\[
 U d\equiv 3Vt(2c-d)\pmod {D_*},\qquad
                  D_*\mid U^2+27V^2t^2 .
\]
The latter integer is nonzero because \(t\ne0\). There are only \(L\) choices of the positive integers \(d,D_*\), by the ordinary divisor bound for these two polynomial-height integers. For each choice, the genuine quadratic \(c^2-cd+d^2=D_*\) allows at most two \(c\)'s. Given \(\lambda\), equation (1) determines \(b\) exactly (the real \(1-\lambda+\lambda^2>0\)), hence \(a=b+t\). Each true positive score has only \(L\) ordered raw sum-of-cubes representations, by the original factor \(x+y\) and its remaining quadratic. Thus **\(t\) and one exact rational number \(\Psi\) leave at most \(M^{o(1)}\) true four-root transitions, without specifying any raw root, old conductor, Kummer field or full coordinate polynomial.** This also covers \(\lambda=0,1\) in the arithmetic definition, irrespective of the determinant interpretation. A fixed list of \(J\) exact labels per genuine \(t\) accordingly costs \(LJ\) transitions per level. The usual weighted comparison per actual matching is \(\ll LJ m^2\) (sum of the other-row counts at all \(t\) is at most \(m^2\)), *before* any late fresh-name costs; the exterior old conductor remains in the global source.

## 3. Joint true old residue with the genuine first jet

At an actual live inert old \(p>3\), use the literal first rational jet
\[
      \theta=\frac{xY-Xy}{2W}
\]
from the [original fixed-level Vieta calculation](https://github.com/Su-long-ai/math/blob/871bf1b52cffcb3ffab953821a1c87b5ebb1186d/notes/support-native-vieta-shape-and-cm-jet.md). Here \(\theta,W\) are units and \(t=0\bmod p\); \(s\) is the real old matching score residue (not an artificial offset). The two given labels \((\theta,\Psi\bmod p)\), together with the actual old \(s\), determine a list of at most **eight** complete \((x,y,X,Y)\bmod p\) states. No target raw head is given.

Indeed \(\Psi=9s(1-\lambda+\lambda^2)\) yields at most two \(\lambda\)'s, reflected under \(\lambda\mapsto1-\lambda\). Put \(m=(x+X)/2,\ n=(y+Y)/2\). The linear equations \(m u^2+n v^2=-rW/6,\ u n-v m=2\theta W\), with determinant \(W\), imply the actual identity
\[
             m=-ru/6-2\theta v^2,\qquad n=-rv/6+2\theta u^2.
\]
By expanding the difference of the two scores,
\[
        t=W\big((r^2+3)/12+12\theta^2 uv\big).
\]
Since \(p\) is inert and \(t=0\bmod p\), the product \(L_0=uv=-(r^2+3)/(144\theta^2)\) is fixed and nonzero. Using the score average then gives
\[
     s=(u^3+v^3)\big(8\theta^3(u^3-v^3)+C_0\big),
                       \quad C_0=r(r^2-9)/108 .
\]
With \(z=u^3\ne0\), this gives the genuine quartic
\[
     8\theta^3z^4+C_0z^3-sz^2+C_0L_0^3z-8\theta^3L_0^6=0 .
\]
Its leading coefficient is a unit. Each of at most four roots gives at most one \(u\) (inert cube bijection), then \(v\), then \(m,n\) and all four raw residues. Taking both possible \(\lambda\)'s proves the stated uniform bound. Across an actual old live \(R_0\) this is a true full raw CRT menu of size \(\le 8^{\omega(R_0)}\). Given one source transition in the same \((D,s,t)\) and a partner with these two co-binned labels, use [actual whole-\(A\) coldness](https://github.com/Su-long-ai/math/blob/68279cb55665e60879502162d3ed3d88c5bb05e7/notes/support-growing-small-prime-native-product.md) at the genuine subproduct for any specified one partner raw head. That head has \(\le L(1+n/R_0)\) total physical choices across the menu; its match is read at the full \(D\), and its true opposite score is read using the actual \(t\), followed by the exact binary divisor bound. No claim of a similar bound at an arbitrary conditioning on a fresh \(p\) is made.

To supply this joint label on the original three-bank positive stock, refine its original old \(\log Z/t^2\bmod p^h\) bins by the single extra \(\Psi\bmod p\) value for each \(p\mid R_0\) **before** the square projection. The old first jet is already common at these factors because the original common unit score and first logarithm digit determine \(\theta\bmod p\). The new total old cost is \(R_0^{h+1}\), with the unchanged fresh full-color cost and original external \(D\). Choose parameters with \((h+1)\rho+\nu<\eta\) instead of \(h\rho+\nu<\eta\); all previous actual \(U,V\) attachments, eligibility and dependent-class costs then persist. This recovers only a smaller \(R_0\), not an overheight raw reconstruction or a global upper. In particular one cannot take both labels at the full \(D\) at this price.

[Exact regression](https://github.com/Su-long-ai/math/blob/f55e7ce70eaebd476b30228bd046f32288127a95/experiments/check_support_vieta_collinearity_norm.js) checks the genuine factor and divisor decoder on 4995 transitions and verifies an actual \(p=47,\ t=25192,\ s=17\) pair of transitions \((38,70),(44,66)\) and \((40,52),(28,54)\) with eight distinct old raw residues. Their common \((\theta,\Psi)=(26,34)\) gives four candidates in the complete field menu, including both actual states with \(\lambda=14,34=1-14\bmod47\). In the actual high-order \(p=7691\) old palette fixture from [the separate orbit theorem](https://github.com/Su-long-ai/math/blob/253747f54e0aece6f376279b5116c53b328e9d11/notes/support-old-cm-orbit-palette.md), the same true \(\theta=897\) instead has **different** \(\Psi\) values \(3605,2184\bmod7691\); the absent label cannot be inferred from the single old first digit, even in a real old/fresh packet.
