# Moving lines and conics with coefficients in the physical native score

**Unrestricted eighth moment open.** Let one real target be \((a,b;c,d)\), with private physical integer roots, \(C=f(a)+f(b)-f(c)-f(d)\ne0\), \(f(x)=x^3+\kappa x\), \(s=a+b-c-d,\ q=a^2+b^2-c^2-d^2\). Put \(G=f(a)-f(c)\), the actual first chord of the native lag, **not** the sum of the two plus scores. The same change of coordinates and separately paid exceptions as in [the real moment-plane theorem](original-native-late-moment-plane-curves.md) apply. Let \(L=M^{o(1)}\) at fixed degrees. Put
\[
 {\cal V}_{d,k}=\left\{\sum_{i=0}^d G^i P_i(s,q):\deg P_i\le k\right\},\qquad k=1,2,\quad m=(d+1){k+2\choose2}.
\]
The coefficients of **every** moment monomial may vary polynomially in the real score, independently.

* At fixed \(C\), an arbitrary nonzero member of \({\cal V}_{d,2}\) catches at most \(Ln\) true four-root rows. It may be chosen separately after the entire opposite physical quartet; all such original weighted octets cost \(Ln^5\).
* For \({\cal V}_{d,1}\) the equation can be selected after the whole opposite quartet **and the actual target root \(a\)**. This fifth-root adaptivity still costs \(Ln^5\).
* On the [original singly assigned bank](original-pooled-wholly-shallow-literal-sidon-bank.md), independently for each actual \(p\) and each old box \(B=(C,G\bmod Q)\), one may fit any nonzero polynomial from this space **over \(\mathbb F_p\), after viewing the entire data**. For \(J\) such rules per box and prime, their total actual incident mass as a fraction of \(W\) is
\[
                 \ll LJ\{ n/U+P^{-1/m}\}.                     \tag{1}
\]
These are genuinely different conics on the individual native \(G\bmod p\) cells, with a common polynomial coefficient law at the given box/prime, not one conic everywhere. Rational coefficient functions of bounded complexity are covered wherever their denominators are nonzero by multiplying through (adjust \(d\)); the theorem with a polynomial already counts all rows on which all its coefficients specialize to zero. It does not permit an unrelated conic on every microcell. The late and fifth-root selection freedoms are separate.

### Recovering the physical opposite gap by a degeneration

Write \(V=b-d\ne0,\ h=s-a,\ c=V-h,\ d_{\rm root}=b-V\), and \(D_a=q+s^2-2as=2(b-c)V\). Then
\[
 V\mid G-C,\qquad V\mid D_a,\qquad D_a\mid 2[C-f(a)-f(s-a)].
\]
If \(G=C\) exactly, \(f(b)=f(d_{\rm root})\) with \(b\ne d_{\rm root}\). Either these pairs do not occur on an injective tail, or \(b^2+bd_{\rm root}+d_{\rm root}^2+\kappa=0\) leaves only \(O_\kappa(1)\) integer pairs, and \(f(a)-f(c)=C\ne0\) supplies only \(L\) pairs by the binary divisor bound. Hence they are harmless even when an equation varies by prefix. For other rows strip every common factor \(G-C\) from the chosen equation. When necessary replace an arbitrary real coefficient fit first by a rational polynomial of polynomial height in the same linear space: take the rational nullspace of the monomial evaluations on the actual hits, using bounded-size integer minors. Both removal and division by the monic linear factor preserve polynomial height. Calling the result \(P\), we get a **nonzero** polynomial \(P(C,s,q)\) of degree at most \(k\). Each actual hit obeys
\[
 V\mid P(C,s,2as-s^2),\qquad V\mid 2[C-f(a)-f(s-a)] .        \tag{2}
\]

For a conic chosen before \(a\), the critical quartic \(K_C=3q^2+s^4+4\kappa s^2-4Cs\) is absolutely irreducible: its \(q\)-square discriminant polynomial in \(s\) has a simple zero at zero when \(C\ne0\). It cannot divide a nonzero conic. A common finite root of the two specialized polynomials in (2) gives \(s\ne0,\ K_C(s,2as-s^2)=0\), so Bézout bounds the exceptional actual heads by \(O(1)\), since the point reads \(a=(q+s^2)/(2s)\). This includes identically zero specializations. At each exceptional \(a\) all rows cost \(Ln\): fix \(b\), use the binary sum divisor bound, and for the at most three \(b\)'s giving a zero sum instead use \(O(n)\). At any other actual \(a\), the resultant is nonzero and polynomial height. Thus (2) fixes a menu of only \(L\) nonzero integer \(V\)'s before \(s\) is read.

For a line chosen even after \(a\), the first polynomial in (2) is nonzero of degree at most two (the three polynomials \(1,s,2as-s^2\) are independent). For all but \(L\) heads the second is a cubic irreducible over \(\mathbb Q\): a rational root would give the monic integral binary equation \(f(a)+f(h)=C\ne0\), which has only \(L\) integer solutions. Handle these few heads unconditionally as before. At every other head the same resultant supplies \(L\) allowed \(V\)'s for this *particular* fitted line. Polynomial-height rationalization may use the five-root prefix on which the equation depends, not a fixed menu of fits.

### No missing whole-fibre component, including conics

Fix one actual such \(a,V\ne0,C\). The variable \(b\) is quadratic over \(h\):
\[
 3Vb^2-3V^2b+f(V)=C-f(a)+f(V-h),\qquad G=f(a)-f(V-h).
\]
Also \(s=a+h,\ q=a^2+2Vb-2V^2+2Vh-h^2\). Thus \(q=Y(h)+z\), where
\[
 Y(h)=a^2-V^2+2Vh-h^2,\qquad
 3z^2=4V(C-G-f(V))+3V^4 .
\]
The right side is a cubic in \(h\) with nonzero leading coefficient. It is not a square over \(\overline{\mathbb Q}(s)\), regardless of multiple finite roots, by its odd pole at infinity. The affine curve in \(h,b\) is consequently absolutely integral. Over \(K=\overline{\mathbb Q}(G)\) the field \(\overline{\mathbb Q}(s)\) has degree exactly three, because \(G=f(a)-f(V+a-s)\) is a cubic polynomial in \(s\). In particular \(1,s,s^2\) form a basis. In its quadratic extension, \(q^2=2Yq+(z^2-Y^2)\), and \(Y(s-a)\) has a **nonzero quadratic coefficient** as a polynomial in \(s\). In any \(K\)-linear relation between \(1,s,q,s^2,sq,q^2\), the coefficient of \(q\) forces the coefficients of \(q^2,sq,q\) to vanish successively (compare \(s^2,s,1\)). The remaining three coefficients then vanish as well. Thus these six monomials are independent over \(K\). This is why a whole exceptional elliptic or singular fibre cannot silently sit inside an allowed test. Merely counting the possible gaps without this non-containment would not prove the bound.

Substitute \(G,s,q\) as above in the actual polynomial on the affine curve in \(h,b\). Its degree is \(O_d(1)\) and it is not identically zero. Bézout gives \(O_d(1)\) intersections, hence that many true ordered rows for each \(a,V\), including singular finite points. Now sum the \(n\) actual \(a\)'s and the \(L\) gap choices. All assertions use nonnegative original weights at most one, not a new uniform distribution on the projection.

### Late native rules on the old physical stock

In the integer monomial embedding of dimension \(m\), every proper rational linear subspace contains at most \(Ln\) true rows of a shore in a given box, by the conic/line theorem. If \(k_p\) real rows of that box are on the selected modular rule at \(p\), at least \((k_p-Ln)_+^m\) ordered \(m\)-tuples have independent **integer** evaluation vectors. The true determinant has polynomial height and each such prime divides it, hence only \(L\) names per tuple. With \(\le2U\) rows,
\(\sum_p(k_p-Ln)_+^m\ll L U^m\). Hölder, the actual \(LR\) partner cap and \(PR=U\) give (1), as in the preceding bank theorem. For any fixed \(d\), \(J\) below both savings, and the old \(Q\)-exponent sufficiently small, deleting those hits preserves the original old signed winner. There is no assumption the specialized test is a nonzero conic on every native microcell, nor any multiplicity payment per possible field coefficient.

**Literature and boundary.** Walsh, [The inverse sieve problem in high dimensions](https://arxiv.org/pdf/1105.1551), Theorem 1.1 and Proposition 2.2, starts from few residue classes for the same integer set at enough small primes. The single-assigned octets here are sampled at different divisors of their own lags. This is not that positive hypothesis, and its inverse theorem does not supply our ruled surfaces. Our determinantal *upper* for freely fitted rules is elementary once we have the true integer fibre bound. The contrast matters: it is still unproved that hypothetical scalar excess forces a positive mass on one of these surfaces, or gives a mixed nonprincipal lower beyond physical self.

[Exact executable regression](../experiments/check_original_native_G_ruled_conics.js): full rank 18 for degree-two-in-\(G\) conic basis on all 16 tested finite curve fibres (959 points); independent late line/conic fits using nonconstant \(G\)-coefficients on the same 222 real rows and 1,104 single-assigned edges. Respectively 126 and 53 nonzero exact determinant divisibilities were checked. Finite examples verify identities and naming, not a proof of an asymptotic supply.
