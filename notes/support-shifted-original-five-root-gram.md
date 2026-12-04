# Shifted single-Haar Gram on actual original eight roots has a five-root certificate

**Status: proved a uniform original positive upper for a genuinely supplied shifted three-coordinate Gram on two original four-root states.** It uses the old two potential equations, not a new Mellin-principal selector. This is separate from the mixed **aggregate** eight-root-by-eight-root state-space Gram, and does not say the centered scalar already lies on the present support. The unrestricted cubic eighth remains OPEN.

## 1. Exact statement and physical orientation

Let \(a,b,c,d\) be the four original physical chords in the two records \((a,b)\), \((c,d)\) at one true nonzero exact level \(t=D(a)-D(b)=D(c)-D(d)\), with original bank mark \(p\mid t,\ p\asymp n\). Work on its root/score-injective live support. Use the fixed integral depression \(f(X)=X^3+\kappa X\); the actual old potential can be written, up to a common unit scale, as \(\phi(X)=3X^2+\rho\) for one fixed \(\rho\). Including this constant is important after a translation of the old polynomial (the two-potential product is not invariant under just dropping it). Standard fixed denominator and bad scaling primes are omitted. Let
\[
 \Gamma_e=f(a_{\rm tail})+f(b_{\rm head}),\quad
 \Gamma_f=f(c_{\rm tail})+f(d_{\rm head}),
 \quad
 \Pi_e=(\phi(a_{\rm head})+\phi(b_{\rm tail}))
       (\phi(a_{\rm tail})+\phi(b_{\rm head})), 
\]
with \(\Pi_f\) defined by \(a,b\mapsto c,d\). Since \(p\mid t\), either alternate score formula for the same \(\Gamma_e\) agrees modulo \(p\). Put \(g=D(a)=D(b),h=D(c)=D(d)\pmod p\), \(\delta=g-h\ne0\), and \(j,k,r,s\) for the four respective actual gaps.

For a directed native transition \(u\to v\) of gaps \(j_u,j_v\), use either one of the two literal voltages
\[
 Z_1(u,v)=\frac{j_v(D(u)-D(v))}{j_u-j_v},\qquad
 Z_2(u,v)=\frac{(v_{\rm head}-u_{\rm head})(D(u)-D(v))}{j_u-j_v}.
\]
If required, both vertical native turns have zero voltage on these strict live denominators. For \(i=1,2\), any fixed signs/masks \(\eta_1,\eta_2\in\{-1,0,1\}\), and arbitrary **given field labels at each prime** \(U_0(p),K_0(p)\), consider
\[
 \Gamma_f-\Gamma_e+
 \eta_1 Z_i(a,c)+\eta_2 Z_i(d,b)=U_0(p),
 \qquad \Pi_e-\Pi_f=K_0(p). \tag{1}
\]
Then per fixed good original bank prime the number of actual marked atoms satisfying (1) is
\[
 \boxed{\ll M^{o(1)} n^4}. \tag{2}
\]
Over the full root-scale bank this is \(M^{o(1)}n^5\), uniformly for the arbitrary prime-dependent field labels. A menu of size \(J\) fixed at each prime costs \(J\). One genuine shared \(\gamma,r,s\) Haar triple, with a literal voltage shifted into **that same** \(\gamma\) and the two raw potential axes not shifted, would have exactly the necessary equations in (1) with \(U_0=K_0=0\); elimination of its actual Mellin scaling gives the product equality whether or not the common literal B09 phase is principal. We neither add that Haar triple to an already collapsed scalar nor infer the support of (1) from atom weights.

## 2. Exact elimination for two or opposite-only arms

The five visible original roots are both roots of \(a\), the head of \(b\), and both roots of \(c\). Let \(w=b_{\rm tail}\) be the first unread root. The monic polynomial
\[
 F(w)=f(w)-f(b_{\rm head})+g
\]
vanishes modulo the original \(p\). Keep \(s=\operatorname{gap}(d)\) and \(Z=d_{\rm head}+d_{\rm tail}\). The native \(D(d)=h\) gives
\[
 3sZ^2+s^3+4\kappa s=4h,\qquad
 f(d_{\rm head})=\frac h2+\frac{Z(h+2s^3+2\kappa s)}{6s}\pmod p. \tag{3}
\]
The latter follows by taking half the score sum and half the difference and then using the former to substitute for \(Z^2\).

Write \(D_s=(j-r)(k-s)\), \(C_0=f(c_{\rm tail})+h/2-\Gamma_e-U_0\). Multiplying the first equation of (1) by \(6s D_s\) and using (3) gives \(\beta(s)Z+\alpha(s)=0\). For \(i=1\),
\[
 \beta =D_s(h+2s^3+2\kappa s),\qquad
 \alpha=6s\left[D_s C_0+
          \delta\big(\eta_1 r(k-s)+\eta_2 k(j-r)\big)\right].
\]
For \(i=2\),
\[
 \begin{split}
 \beta&=D_s(h+2s^3+2\kappa s)-3s\delta\eta_2(j-r),\\
 \alpha&=6s\left[D_s C_0+\delta\big(\eta_1(c_{\rm head}-a_{\rm head})(k-s)
                  +\eta_2(b_{\rm head}-s/2)(j-r)\big)\right].
 \end{split}
\]
Now use the genuine two potential axes. Let \(M(s,Z)=\Pi_e-\Pi_f-K_0\), with \(d=((Z+s)/2,(Z-s)/2)\). The two necessary polynomials for \(s\) are
\[
 E_s=3s\alpha^2+(s^3+4\kappa s-4h)\beta^2,\qquad
 L_s=(2\beta)^9 M(s,-\alpha/\beta).
\]
They have integer coefficients after the indicated clearing, and \(\deg_s E_s=11,\ \mathrm{lc}_s E_s=4(j-r)^2\). There is **no division hypothesis on \(\beta\)** for the common-root implication: a true lift with \(\beta=0\) has \(\alpha=0\) and then both polynomials vanish (the homogeneous numerator of \(L_s\) is polynomial). Extraneous polynomial roots are harmless. The resultant \(\operatorname{Res}_w(F,\operatorname{Res}_s(E_s,L_s))\) is therefore a bounded-degree necessary polynomial in the same visible five roots and numerical labels.

## 3. Nonidentity and uniformity over prime-dependent labels

Assign weight one to roots and their linear coordinates, two to \(\kappa,\rho\), three to \(U_0\) and four to \(K_0\). The construction is weighted homogeneous; the top pure coefficient polynomial is obtained by setting all four of those constants to zero. For every \(\eta_2\ne0\) in the stated sign set the [exact certificate](../experiments/support_shifted_original_five_root_gram.py) uses
\[
 (a,b_{\rm head},c)=((2,1),6,(5,3)).
\]
Modulo 31 the monic \(F\) is fully split with the three distinct roots \(12,21,29\). For each root the specialized \(E_s,L_s\) have degrees 11 and 40 and nonzero resultant, for all sign choices except \(i=2,\eta_1=\eta_2=1\), which is certified instead modulo 73 with roots \(21,22,30\). Their degree-11 leading coefficient is a unit, so an accidental lower degree of the other specialized polynomial only changes the padded resultant by a unit. The resulting pure five-root polynomial is nonzero in characteristic zero, hence remains so modulo all but a fixed finite set. Its highest root-degree also remains nonzero when \(\kappa,\rho,U_0(p),K_0(p)\) are arbitrary field constants at a good prime. Thus no height consistency of the supplied residue labels is needed.

If \(\eta_2=0\), the only nonzero voltage is already on the visible four endpoints of \(a,c\). Then (1) prescribes \(f(d_{\rm head})\) from visible roots; by the original native score the value of \(f(d_{\rm tail})\) is prescribed too. Use two monic cubic equations for these roots and the original potential-product equation. The same prefix and three split \(F\)-roots modulo 31 certify a nonzero iterated resultant for both voltage types and either sign. If both \(\eta_1,\eta_2=0\), the same argument works with forward voltage zero (or use directly the prefix-measurable alternate score equality). The highest-weight argument is unchanged.

Finally over the actual bank support injectivity makes the allowed residues of the five distinct actual roots a product grid of size at most \(n\) in each slot. The nonzero bounded-degree condition costs \(O_P(n^4)\) such prefixes per good prime by the grid zero bound. Given an original prefix and \(p\), read the missing \(b\)-mate from \(F\) on the root-injective support; it fixes true \(t\), then the original exact score \(D(c)-t\ne0\) gives divisor-many possible actual \(d\). This proves (2) with no new prime or forecast depending on an exposed answer. The [original live-axis deletions](support-original-five-root-b04-b09-checkerboard-eliminant.md) are likewise prefix-measurable and fifth-scale.

## 4. Strict difference from the old unshifted support, and scope

The exact regression includes two fully actual root-disjoint same-level atoms inside the signed score-injective pure-cube dictionary \([1,41]\) modulo 83. For \(Z_1\) the old true level is 46646; the native alternate scores are \(70,11\), the common potential product is 46, and the actual two voltage terms are \(17,42\). For \(Z_2\) the old true level is 50713; the scores are \(41,80\), the common product is 31, and the two voltage terms are \(62,65\). Both satisfy the shifted equality with signs \(+,+\) on live gates; neither satisfies the unshifted score equality. Thus one cannot simply call the shifted kernel a mask inside the unshifted one.

Equation (2) concerns genuine **two** four-root states, with original native \(p\), known score divisor, old row normalization, and the explicit single-state code. It is not an estimate for the different \((8+8)\)-root mixed-row aggregate Gram, nor does it claim a signed lower or that the old scalar contains this shifted Haar. If an actual source supplies the shifted shared Haar, its support is now directly priced at the original fifth scale and does not require the missing inference from a positive cycle to a coherent B09 frequency.


## 5. Stronger adaptive form: a complete first record and one true target head may be fixed

The real label menu in (1) may depend upon the **entire** first record and one actual root \(A=c_{\rm head}\) of the second record at the original \(p\). With that full prefix fixed the **native field fiber itself is uniformly bounded** on the live chart, for both literal voltages and signs; no root-scale divisor forecast of another prime is required. This gives the same global \(M^{o(1)}Jn^5\) upper for \(J\) permitted shifted pairs per full prefix, stronger in its allowed dependence than (2).

Indeed \(c_{\rm tail}=A-r,\ h(r)=f(A)-f(A-r)\). For each given \(r\), the equations \(D(d)=h,\ \Pi_f=\Pi_e-K_0\) give a bounded-degree finite fiber in the two actual coordinates of \(d\). On any possible curve of \(f(d_{\rm head})-f(d_{\rm tail})=h\) both coordinates would have poles of the same positive order at infinity (the leading cubes cancel), so both quadratic potential factors, and then their product, would have a genuine pole. Thus the constant-product condition kills every such curve. It remains to rule out a curve over the variable \(r\) obeying the actual additive shift. Take any place over \(r=\infty\) on a putative dominant component, so \(h\sim r^3,\ c_{\rm tail}\sim-r\). Along the true native score relations
\[
 \Gamma_f=f(c_{\rm tail})+f(d_{\rm head})=f(A)+f(d_{\rm tail})
\]
is an exact equality of rational functions on this curve.

If \(d_{\rm tail}\) is bounded at the place, then \(d_{\rm head}\asymp r,\ s\sim d_{\rm head}\), and \(\Gamma_f\) is bounded. The recut \(Z_1\) forward term has order \(r^3\) if it occurs and its opposite term has nonzero order \(r^2\); the graph \(Z_2\) forward term has nonzero order \(r^2\) (the fixed \(A-a_{\rm head}\) is a unit by actual root privacy) and its opposite term has order \(r^3\) if present. No additive cancellation is possible if at least one arm is used. If neither is used, \(\Gamma_f=U_0+\Gamma_e\) instead directly fixes the score of the actual \(d_{\rm tail}\) and hence that root up to a constant; its physical completion with the already fixed \(A\) is paid by the native exact score and the prescribed potential. More directly, for a single fixed \(r\), \(d_{\rm tail}\) has at most three choices; on a putative infinite curve with \(d_{\rm tail}\) fixed, the product condition forces \(d_{\rm head}^2\) to track the growing \(c_{\rm tail}^2\) unless the first potential factor is zero. This last case is a genuine raw exceptional zero when both arms are absent, as explained below.

If \(d_{\rm tail}\) has a pole, its pair potential has a true pole. Hence the other pair potential must vanish at infinity and
\[
 d_{\rm head}/r\to z,\qquad z^2=-1.
\]
The cubic relation then forces \(d_{\rm tail}/r\to z'\), with \((z')^3=z^3-1=-1-z\ne0\). In particular \(s\sim(z-z')r\) and \(z\ne z'\). The leading coefficient of the shifted additive equality after division by \(r^3\) for \(Z_1\) is \(-1+z^3+\eta_1\), nonzero for \(p>5\). For \(Z_2\) it is
\[
 (z')^3-\eta_2 z/(z-z').
\]
When \(\eta_2=0\) this is nonzero. Otherwise cancellation would require \(z'=z+\eta_2(z+1)/2\). If \(\eta_2=1\), substituting into \((z')^3=-1-z\) forces \(9+5z=0\), impossible outside characteristics \(2,53\). If \(\eta_2=-1\), it forces \(5(1+z)=0\), impossible for \(p>5\). Thus none of these branches can be dominant.

This proves a uniformly bounded field fiber for **at least one nonzero voltage arm** (omit the finitely many additional small primes 5 and 53). In the completely unshifted \(\eta_1=\eta_2=0\) case, the fixed target root and \(\Gamma_f\) give the exact native mate score in \((c_{\rm head},d_{\rm tail})\). If its potential is nonzero then \(\Pi_f\) fixes the other potential and again gives a uniformly bounded fiber. If it is zero, the second loop can only have \(O(1)\) possible pinned heads \(A\) **provided \(\Gamma_f\) is held fixed while scanning \(A\)**. For a prefix-adaptive \(\Gamma_f\), this exception need not be a short list; the fully unshifted case is deliberately *not* claimed for the extra pin. Equation (2) for the unshifted **whole-first-record** receiver remains valid by the simpler prefix grid argument above.

On the nonzero-arm branch summing the bounded fiber over the original \(M^{o(1)}n^4\) marked first records and \(n\) actual pinned target heads gives \(M^{o(1)}n^5\). This relies on the original known nonzero \(t\) attaching its bank primes to each first record, not on an independent sampling of new primes.
