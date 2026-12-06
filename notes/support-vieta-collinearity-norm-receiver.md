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

## 4. Only the direction denominator's support is needed at an old-live lag

Continue with an actual old-live transition; in particular there is some inert \(p_0\mid t\) where \(W\) is a unit. The denominator of \(\Psi\) alone, without its numerator, already suffices in §2's conclusion. In fact it suffices to give its **prime support outside \(6t\)**.

First write \(\lambda=c/d\) and \(V=\operatorname{den}(\Psi)\) as in §2. For a prime \(q\mid d\) let \(e=v_q(d)\) and \(j=v_q(t)\). The exact numerator before reduction is \(9b\,d(c^2-cd+d^2)+t(c+d)^3\). If \(e>j\) its valuation is exactly \(j\), so \(v_q(V)=3e-j\); otherwise \(0<e\le j\). Thus if full \(V,t\) are given there are only \(L\) possible denominators \(d\) (and no primes outside \(Vt\)). In particular away from \(t\), \(v_q(V)=3v_q(d)\).

Next let \(u=g p,\ v=g q\) with \(g>0\), coprime signed primitive coordinates \(p,q\), and \(W_0=p^3+q^3\ne0\); this use of \((p,q)\) is for gaps, not primes. The actual \(g\mid t\). Write \(B=Xp^2+Yq^2\) using the original second physical endpoint \((X,Y)\), not a slope substituted independently. The exact Vieta formula is
\[
       \lambda=-\frac{g W_0+3B}{gW_0},\qquad
       d=\frac{g|W_0|}{\gcd(g|W_0|,3B)} .
\]
Let \(K=\gcd(|W_0|,g|W_0|/d)\), which divides both \(W_0\) and \(3B\). The exact identities
\[
 q^3(X^2p+Y^2q)=B^2-2Xp^2B+X^2pW_0,\qquad
 t/g=3(X^2p+Y^2q)+3g B+g^2 W_0
\]
show \(K\mid 3t/g\), after multiplying the second identity by \(3q^3\) and using \(\gcd(q,W_0)=1\). Primewise \(W_0\mid dK\), hence \(W_0\mid 3dt/g\). Conversely primewise away from \(6t\), \(g,K\) have no factors and
\[
           v_\ell(V)=3v_\ell(d)=3v_\ell(W_0).
 \tag{3}
\]
If only the prime support of \(V\) outside \(6t\) is given, this supplies the support of \(d\) up to primes of \(6t\). There are \(M^{o(1)}\) integers \(d\le M^{O(1)}\) supported on that fixed polynomial-height squarefree product, uniformly: for every fixed \(\epsilon>0\), Rankin gives \(M^{O(\epsilon)}\prod_\ell(1-\ell^{-\epsilon})^{-1}\), and the logarithm of the product is \(o(\log M)\) by the polynomial height of the support product and the elementary bound \(\ell_i\ge i+1\) for its \(i\)-th prime. Thus giving the support instead of the exact exponent vector is harmless for this receiver.

Now \(d,t\) give \(L\) choices of \(g,W_0\), then at most \(L\) primitive \((p,q)\) from \(p^3+q^3=W_0\) by the nonzero signed binary cubic sum factorization. Both gaps \(u,v\) are nonzero because the two actual edges are distinct in the same matching. The true raw midpoints satisfy
\[
          3\{u(x+X)^2+v(y+Y)^2\}=4t-W\ne0 .
\]
The right side is nonzero since \(p_0\mid t\) and \(W\) is a unit at \(p_0\). For fixed signed \(u,v\) a uniform binary norm count gives \(L\) possible midpoints of height \(O(M)\). To see the uniformity directly, multiply the displayed norm by \(u\) and use the quadratic field of \(-uv\) (or split into two integer factors if it is a square). A nonzero norm of polynomial height gives at most divisor-subpower principal ideals, since each rational prime has at most two ideal primes above it. Each such ideal affords at most \(O(\log M)\) generators in the polynomial-height box up to bounded torsion: real quadratic units have uniform positive logarithmic spacing and the fixed nonzero norm gives a polynomial-height reciprocal bound, while imaginary units are finite. The two midpoints recover all four physical roots. This proves the exact support receiver, including \(d=1\) and hence either repeated Vieta endpoint \(\lambda=0,1\).

A further receiver is **one exact cubic class of \(W_0\)** instead of its support. Fix \(t\) and write \(W_0=d_0 z^3\) in that prescribed class, \(d_0>0\) cube-free, \(z\) a signed integer. Then \((p/z,q/z)\) is on the true Fermat twist \(X^3+Y^3=d_0\) of polynomial rational height. The [uniform rational CM twist packing](https://github.com/Su-long-ai/math/blob/251cc868323f22010df4499cade5beee51d271a9/notes/support-native-matching-kummer-group.md#2-a-fixed-cubic-class-has-only-a-subpower-of-actual-scores-uniformly) gives \(L\) such rational points, including signed directions. A normalized rational pair recovers the primitive direction up to its two signs; choosing \(g\mid t\) and applying the same nonzero midpoint norm gives the claim.

Consequently, at a fixed true \(t\) and relative to any preassigned polynomial-height nonzero integer \(F\), the actual transitions with
\[
   \prod_{\ell\nmid 6tF,\;v_\ell(W_0)\not\equiv0\bmod3}\ell\ \le Y
\]
number at most \(LY\), for polynomial \(Y\). Inside \(6tF\) there are only \(3^{\omega(6tF)}=L\) class choices; outside, enumerate the product \(\le Y\) and its at most \(2^{\omega(\text{product})}=L\) exponent choices. This counts cubic classes, not all possible successful prime vectors of unrestricted size. On a true comparison, \(F\) may depend on the complete *other* transition and exact \(t\), but not on the target's unseen \(W_0\). Summing over other rows costs \(L Y m^2\) on an original matching, where \(m\) is its actual size. Thus from the old/fresh co-bin of mass \(E R_0^{-h}/L\) one may exclude these low-private-support rows on either shore whenever \(L Y m^2=o(E R_0^{-h}/L)\). If the optional \(\Psi\bmod R_0\) refinement is also used, the mass there is instead \(E R_0^{-h-1}/L\). In these statements the original four-class-independent comparison already pays actual \(V,U\) attachments by the original nonzero difference and level; if used earlier before that trim one must allow all fresh bank names. The original exterior \(D\) is unchanged.

## 5. Directional primes force a different algebraic specialization, and a genuine discriminant

Use the [degree-nine orbit polynomial \(G\)](https://github.com/Su-long-ai/math/blob/253747f54e0aece6f376279b5116c53b328e9d11/notes/support-old-cm-orbit-palette.md) of the projective inverse-\(x_W\) cubes. At an actual prime \(\ell\mid W_0,\ \ell\nmid6t\), write \(e=v_\ell(W_0)>0\). Equation (3) gives \(v_\ell(\lambda)=-e\), since \(c,d\) are coprime. Then \(S=b+\lambda t\) has \(v_\ell(S)=-e\). In a compatible local cube-root extension, scale the normalized Vieta point by \(1/\lambda\):
\[
 \left[u+\frac X\lambda:v+\frac Y\lambda:\frac{\sqrt[3]S}{\lambda}\right].
\]
Its first two coordinates are units, reducing to \(u,v\); its third has exact valuation \(2e/3\). Its reduction is the flex \(\tau=[u:v:0]\). If \(u+v=0\bmod\ell\) then \(\tau=O\); otherwise it is one of the two other order-three points fixed by CM. Its lift with normalization coordinate zero is already defined after the unramified extension containing cube roots of unity; the raw slope \(u:v\) is congruent to that lift's slope to depth at least \(e\), by the primitive residue and the simple cube-root equation. Thus the Vieta point differs from this lift by formal depth \(2e/3\), measured with \(v_\ell(\ell)=1\). In particular all three rotated Vieta summands have the same reduction; their differences have at least that depth. These facts hold even if an original score radical is ramified. If \(e\not\equiv0\bmod3\), \(\mathbb Q(\omega,\sqrt[3]S)\) is genuinely ramified at this prime, since \(v_\ell(S)=-e\); a field generated by cube roots of \(\ell\)-units is unramified. Taking \(F\) to contain the other transition's score numerators and denominators makes the large private ramification set from §4 apply to these two actual fields. This does not claim the prime is private relative to both endpoint scores of its own transition.

We need a nonzero discriminant, not just a formal discriminant of a polynomial which may identically have repeated roots. The following wholly arithmetic trim costs \(Lm^2\) before later names. As in the [exact field receiver](https://github.com/Su-long-ai/math/blob/2db30b3b3e983a5a8527acfef011a982e5afffc8/notes/support-cm-field-of-definition-receiver.md), remove the fixed finite endpoint cubic classes whose real pure cubic fields can contain nonrational bounded-degree torsion, and the trivial class, and keep the original two endpoint classes independent. Remove torsion normalized Vieta points too: their score is in the same kind of fixed finite set (an actually nontivial class with rational torsion would be fixed by CM and hence the origin, impossible for the normalized finite point). The [prior fixed-\([S]\) true lag receiver](https://github.com/Su-long-ai/math/blob/871bf1b52cffcb3ffab953821a1c87b5ebb1186d/notes/support-native-vieta-shape-and-cm-jet.md) costs only \(L\) rows per actual \(t\) for these finitely many classes. Remove \(\lambda=0,1\) by the preceding new denominator-1 receiver. All the single-row deletions described here cost \(L\sum_t B_t\le Lm^2\) on the actual square. They are negligible with later names charged as in the original comparison.

Now equality of two of the nine values would give an equality \(Z_{ij0}=\pm\omega^k Z_{i'j'0}\) on the fixed global elliptic curve. If the Vieta cubic class is distinct from both endpoint classes, the three nonzero eigenspaces are different (linear independence of the three cubeclasses is *not* needed). Comparing components forces identical three assignments up to the simultaneous rotation. If \([S]=[a]\), the independent second endpoint forces the positive sign and \(k=j-j'\) in the equality. For \(k=0\) this forces \(i=i',j=j'\). Otherwise comparison in the first eigenspace gives \(\mathsf R=\zeta\mathsf P\) modulo torsion, where \(\zeta\) is a ratio of differences of distinct cube roots of unity, hence a sixth root of unity (a zero numerator would instead make \(\mathsf R\) torsion). Since \(\mathsf R,\mathsf P\) are both real, complex conjugation forces \(\zeta=\pm1\) on the nontorsion component. The residual torsion is in the same real pure cubic field, so is rational after the finite class trim. Its invariance under the actual cube automorphism simultaneously acting by \(\omega\) on both summands forces it to be fixed by \(\omega\); the only rational such point is \(O\). Thus \(\mathsf R=\pm\mathsf P\) exactly. The minus sign is ruled out at any actual old-live \(p_0\) by collinearity and the true \(\overline{\mathsf Q}\ne O\). The plus sign forces the raw \(R\) to be proportional to \(P\); since the two original nonzero raw vectors are not proportional (their cubic classes differ), the true Vieta affine expression forces \(\lambda=1\), an already deleted case. The case \([S]=[b]\) is symmetric. Thus the nine global roots are distinct on the retained genuine stock.

Homogenize the primitive integral \(G\) and take its ordinary binary-form discriminant \(\operatorname{Disc}(G)\ne0\). At each directional \(\ell\) as above, in the nine configurations indexed by \(i,j\) with the Vieta exponent \(0\), simultaneous shift of \(i,j\) is equivalent, up to the diagonal CM rotation, to rotating just \(\mathsf R\). It follows that the projective inverse-\(x_W\)-cube roots in each of the **three disjoint triples** with \(i-j\) fixed differ to depth at least \(2e/3\). This uses the extension of \(E_1\to\mathbb P^1\) by \(x_W^{-3}\) over good primes \(>3\): \(x_W\) is the ordinary double quotient coordinate, inversion and cubing are morphisms of \(\mathbb P^1\). Thus the argument does not require the intermediate quotient point to be affine or a nonzero unit. Equivalently normalize each projective linear factor to have a unit coefficient over a local splitting DVR. Their product's scalar factor is a unit by primitivity and the local Gauss lemma. Each of the nine in-triple root determinants has valuation at least \(2e/3\); the discriminant uses their squares, so
\[
                \ell^{12e}\mid\operatorname{Disc}(G).
\]
The potentially ramified splitting DVR is normalized by \(v_\ell(\ell)=1\) in this formula; the result is a divisibility of the actual rational integer.

Independently, at any true old-live \(p_0\mid t\), the three disjoint root pairs \(10/20,\ 01/02,\ 11/22\) have a group comparison identity \(Z_2+\omega^2 Z_1=-\omega Z_{000}\), directly from \(1+\omega+\omega^2=0\). The actual \(Z_{000}\) has formal depth \(2v_{p_0}(t)\). Taking the same regular projective quotient (invariant under \(-\omega^2\)) in these three pairs gives \(p_0^{12v_{p_0}(t)}\mid\operatorname{Disc}(G)\). The two prime products are disjoint. In particular, in a true two-transition comparison the individual discriminants and the square of the fused relative resultant also occur in the discriminant of \(GG'\). The directional primes are not the original late fresh \(V\), and these divisibilities do not presently upper-bound the heights or the family of realized discriminants well enough to pay the original comparison. They distinguish a physical Vieta construction from independent arbitrary points.

[Additional regression](https://github.com/Su-long-ai/math/blob/07294dc51666a4b9ea3ea860cc525dc3ca3bbae9/experiments/check_support_vieta_collinearity_norm.js) observes exact denominator exponents and the three genuine triple collapses at directional primes \(5,43,241\), all with actual \(e=1\) and coprime to their own levels. The \(43\) prime has the nonorigin order-three flex and uses its true cubic residue-field extension for the original pair points; the \(5,241\) examples have the origin flex. This finite calculation checks the actual degenerations, not merely abstract nine roots in a synthetic field. The discriminant exponent is proved by the projective DVR argument, rather than inferred from a finite mod-prime fixture.

## 6. General fixed cubic full-score denominator and same-prime split/ramified contrast

A separate exact terminal from §§2 and 4 works for \(f(x)=x^3+\kappa x\) without giving Kummer points on a false full-score Fermat curve. Use the two true full endpoint scores \(a_f,b_f>0\), their actual lag \(t_f=a_f-b_f\ne0\), and the literal raw Vieta parameter \(\lambda\), unchanged by the linear term. Define the full-score rational label
\[
               \Psi_f=9b_f(1-\lambda+\lambda^2)+(1+\lambda)^3 t_f .
\]
The numerator-and-denominator argument of §2 is purely algebraic with actual integral \(b_f,t_f\), so **\(t_f\) plus the exact \(\Psi_f\)** gives \(L\) raw transitions for every fixed cubic. This statement does not identify full-score normalized points with the pure cubic elliptic curve.

Even just the **prime support** of its reduced positive denominator suffices at a fixed \(t_f\) on the own directional-good stock of the [true general-cubic supplier](https://github.com/Su-long-ai/math/blob/33373c64c4f017bc72ad8f5d5bb5772b4c90aa22/notes/support-original-inert-directional-cross-primes.md#5-general-fixed-depressed-cubic-an-irreducible-homogeneous-companion-on-the-same-stock). Write \(d=\operatorname{den}\lambda\), \(V_f=\operatorname{den}\Psi_f\). The valuation argument of §4 with true \(b_f,t_f\) shows every prime dividing \(d\) is in the support of \(V_f t_f\): if \(v_\ell(d)>v_\ell(t_f)\) then \(v_\ell(V_f)=3v_\ell(d)-v_\ell(t_f)>0\). Thus \(t_f\) and that support give \(L\) denominator choices by the same smooth-support bound. For actual gaps \((u,v)=g(p,q)\), choose \(g\mid t_f\); this divisibility holds for the genuine full score differences as well. Put \(H_0=p+q\ne0,\ W_0=p^3+q^3\ne0\), and set the actual but not yet known homogeneous lag \(t_0=t_f-\kappa g H_0\). The exact same raw parameter has denominator
\[
                  d=\frac{g|W_0|}{\gcd(g|W_0|,3(Xp^2+Yq^2))}.
\]
As before \(K=\gcd(|W_0|,g|W_0|/d)\mid 3t_0/g\). Crucially its part \(\gcd(K,|H_0|)\) also divides \(3t_f/g\), since \(t_f/g-t_0/g=\kappa H_0\). Primewise
\[
       |H_0|\mid d\,\gcd(K,|H_0|),\qquad |W_0|\mid dK .
\]
Thus \(H_0\mid 3dt_f/g\) is read **first** by divisors, before knowing the homogeneous lag. Now \(t_0\) is explicit, and on the true directional-good row it is nonzero because it is a unit at its actual mark (\(t_0\equiv t_f\bmod q_{\rm mark}\)). Read \(W_0\mid 3dt_0/g\) by divisors, then the primitive gap, then the actual binary quadratic midpoint norm with RHS \(4t_0-W\). This RHS is nonzero because it is a unit at that same genuine directional prime (\(q_{\rm mark}\mid W,\ q_{\rm mark}\nmid t_0\)). The proof uses that condition only to rule out a zero norm or zero homogeneous lag; the receiver does not need the prime's name as input. The output is an exact denominator-support terminal on genuine good general-cubic rows, not a claim that there is a short set of such supports.

At that same real directional prime write \(e=-v_q(\lambda)=1\) or \(2\) as in the true supplier. The \(b_f\)-term of \(\Psi_f\) then has valuation at least \(-2e\), while the \(t_f\)-term has valuation \(-3e\), so the actual \(v_q(\Psi_f)=-3e\). Moreover
\[
 \frac{\Psi_f}{t_f\lambda^3}
 =(1+\lambda^{-1})^3+\frac{9b_f}{t_f\lambda}(1-\lambda^{-1}+\lambda^{-2})
 \ \in\ 1+q^e\mathbb Z_q .
\]
Hensel at \(q>3\) proves that the **literal** rational \(\Psi_f/t_f\) is a cube in \(\mathbb Q_q\). The very same \(q\) ramifies in the actual full Vieta score class \(S_f\) and its homogeneous companion \(S_0\), whose valuations are \(-e\) rather than divisible by three. In the stronger numerator-height regime \(Q^2>2M\), \(e=1\), so \(\Psi_f\) (and \(\Psi_f/t_f\)) is simultaneously ramified as a **quadratic** class, by its odd valuation. These are exact distinct words on the same physical mark, not an assumed equality of their global classes, and not a way to reuse an unconnected prime's splitting. The supported prime valuation gives no short menu of the \(\Psi_f\)-denominators.

[Regression](https://github.com/Su-long-ai/math/blob/ffede5510947498b0e1cf7f0f49e05053be50b8a/experiments/check_support_vieta_collinearity_norm.js) tests 1390 genuine full-\(\kappa=7\) transitions' denominator and \(H_0\) cancellations and the actual \(q=17\) crossed fixture: true full lag \(-120856\), first homogeneous lag \(-120737\), raw \(H=-17\), exact \(\Psi_f\) denominator exponent 3, and its normalized cube-unit reduction equal to one. The overall scalar theorem is still open.
