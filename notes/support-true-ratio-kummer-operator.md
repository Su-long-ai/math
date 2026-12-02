# Power-character tests of rational true score ratios, and the B04/B09 boundary

This is a drop-in non-linear step for the [original small-prime signature theorem](support-actual-rectangle-small-prime-signatures.md), with no replacement of an old native prime or pad. There is also a genuine exact **B09 crossed polynomial replay** to which the step can apply. In contrast, an actual repeated-score grid disproves a ratio-only description of the B04 leading or finite discriminant, even after separable squareclass factors.

Keep the two true triples and literal common \(c=(c_1,c_2)\) of that theorem:
\[
\begin{split}
 & a=f(x_1)-f(x_2),\quad c=f(c_1)-f(c_2),\quad
 b=f(z)-f(y),\quad d=f(v)-f(w),\\
 & S=f(x_1)-f(x_2)+f(y),\quad L=S-c=f(z)-f(v)+f(w),\\
 & A=S-f(y)=a,\qquad D=S-f(z)=a-b,\qquad r=b/a=1-D/A.
\end{split}
\]
Here \(A,D\) are literal nonzero integer score expressions, not residues at an independent test prime. The original marked atom has \(p\mid D\ne0,\ q\mid a-c\ne0\), and all original pad denominators unchanged. The \(p\) in these designations is **not** one of the independent test labels below.

## 1. Multiplicative convolution, including arbitrary character twists

Let \(m\ge2\) be a fixed prime (particularly \(m=2,3\)), let \(\ell\) be a test prime \(\ell\equiv1\bmod m\), and choose a multiplicative character \(\chi\) of order \(m\) on \(\mathbb F_\ell^\times\). Prescribe a reduced, nonzero rational function \(\Phi\in\mathbb F_\ell(R)\) of bounded degree. Assume it has a geometric zero or pole away from \(R=1,\infty\) of order not divisible by \(m\). For each \(1\le h<m\) the complete matrix on the unit score residues has
\[
 \big\|\big[\chi^h(\Phi(1-\beta/\alpha))\big]_{\alpha,\beta\in\mathbb F_\ell^\times}\big\|_{\rm op}
 \ll_{\deg\Phi} \sqrt\ell .
\]
Set the kernel to zero at an actual zero or pole. Adding zero rows and columns at zero score preserves the norm. To prove the bound, the rows depend on \(\beta/\alpha\), so the multiplicative characters diagonalize it; their eigenvalues, up to inversion conventions, are
\[
 \sum_{x\in\mathbb F_\ell^\times}\psi(x)\chi^h(\Phi(1-x))
\]
for **every** multiplicative twist \(\psi\), including the trivial one. Write \(\psi=\eta^j,\ \chi=\eta^{(\ell-1)u/m}\) for a primitive character \(\eta\) and \(u\) coprime to \(m\). At the named odd-order (for \(m=2\)) place \(x_0=1-R_0\ne0,\infty\), the Kummer argument \(x^j\Phi(1-x)^{h(\ell-1)u/m}\) has order not divisible by \(\ell-1\), irrespective of \(j\). Hence it is not a constant times an \((\ell-1)\)-st power, even geometrically. The [complete Weil estimate, original p. 205](https://cdn.ncbi.nlm.nih.gov/pmc/blobs/d90b/1079093/43f011b077fc/pnas01706-0035.png) depends on the number of distinct participating places, \(O(\deg\Phi+1)\), not the possibly large displayed exponent \(j\). This gives the asserted uniform norm for all twists. Over this finite field the exact Kummer exception is
\[
                  \Phi(R)=C(R-1)^e H(R)^m
\]
with a constant \(C\ne0\), since all other geometric valuation orders are multiples of \(m\). On units its nonzero kernel is one multiplicative character up to a constant and a bounded number of deleted ratio bins; it really can have operator norm comparable to \(\ell\). A nontrivial zero somewhere is not enough if it is solely \(R=1\).

A fixed bounded-degree rational \(\Phi\) over \(\mathbb Q\) of polynomial height and one nonexceptional geometric factor as above has the same good reduction at all but \(O(1)\) primes in a polynomial-size test band. Clear denominators, use the square-free factors of its numerator and denominator (fixed-degree coefficient height stays polynomial), then avoid their leading coefficients, discriminants, pairwise resultants and value at \(1\) of a chosen odd-order factor. Their nonzero product has polynomial height. Alternatively prescribe an arbitrary such finite-field \(\Phi\) separately at each common cell and each test prime **before** the test list is chosen.

This replaces the \(\sqrt\ell\) Paley step in the cited old-weight entropy argument. Nothing changes in the true-score residue census or the CRT norm tensorization, even with an arbitrary pre-fixed rank \(R\) bit predictor over the two actual shores. In order \(m\) use \(\mu_m\) outputs and an \(\mathbb F_m\)-rank \(R\) predictor; each of its integer powers yields a complex sign matrix of rank at most \(m^R\) by the number of distinct rows. For two different tests the product rank is at most \(m^{2R}\). In the exact two-copy collision identity the one-test factor is \(m\Pr(\sigma(X)=\sigma(Y))=1+\sum_{h=1}^{m-1}\mathbb E_\ell\sigma_\ell(X)^h\overline{\sigma_\ell(Y)^h}\). Applying the same pair-of-tests bound separately to the finitely many \(h\)'s gives the same budget
\[
                          m^{k+R}\le n^{\delta/2-\xi}
\]
for \(k\) near-uniform common additional tests, with the fixed positive \(\xi\) margin absorbing the old Cartesian-density parameter. Both the true normalized per-cell positive weight and the global original mass distribution are those of the base theorem. This quotient also works with \(b/d=1-(L-f(y))/(L-f(z))\), by swapping the shores and using those genuinely shifted unit score variables; \(b/d\) is **not** a function of \(b/a\) at a general common cell.

When \(\Phi\) is allowed to vary with \(\ell\), do not attach zeros of \(\Phi\) across prime labels as if coefficients were fixed. At each prime zeros and poles instead use \(O_{\deg\Phi}(1)\) specified unit *ratios*, each a permutation from one unit score residue to the other. With normalized multiplicity vectors, their mass is bounded by \(O_{\deg\Phi}(\sqrt{E_F(\ell)E_G(\ell)}/(FG))\) by Cauchy. On average over the small test bank, exact residue collisions give \(E_F/F^2\ll M^{o(1)}/F+O(1/\#\ell)\) and similarly for \(G\). Thus these events have power-small average, also after the base theorem's old-weight density comparison. Exact \(A=0,D=0\) are absent on the selected original records; roots on those finitely many literal scores may also be removed from the corresponding ambient shore at divisor cost. Primes dividing nonzero score values attach \(O(1)\) times. This justifies zero filling and subsequent actual removal for the chosen list. The resulting entropy excludes a sizeable sector whose \(\Phi(r)\) is prescribed as an \(m\)-th power or has a separable multiplicative \(m\)-class forecast of sufficiently low rank. It does not produce such an algebraic restriction from the original p or q mark.

## 2. An exact B09 crossed polynomial replay has a divisor-thin pole

Use the physical orientation of [the earlier crossed B09 replay](support-crossed-b09-phase-replay.md). Here use exact rational phases, not reductions at the old p. Let \(j=x_1-x_2\), \(k=a/j\), \(s=c_1-c_2\), \(k_c=c/s\). The crossed plus phase is
\[
            \lambda_+ = k_c/k - s/j .
\]
These are polynomial-height nonzero signed integers in integral coordinates before taking ratios. The lower crossed pair is the true \(R_-=(d,b)\). With \(\rho=(z-y)/(v-w)\) and \(\tau=b/d\), its exact phase
\(\lambda_-=\tau/\rho-\rho\) satisfies
\[
                       \lambda_-^2+4\tau=(\tau/\rho+\rho)^2.
\]
This is the same quadratic discriminant identity as the old B09 normalized gap equation; it is not the full cofactor-curve discriminant of B04. At a genuine **exact** replay
\(\lambda_-=\Psi(\lambda_+)\), with a bounded-degree real rational-coefficient polynomial \(\Psi\) supplied per common \((S,L,c_1,c_2)\) (not after reading p, q or the rear record), put
\[
 U=L-f(y)=a-c,\quad V=L-f(z)=-d,\quad
 \Gamma=\frac{4U}{4+\Psi(\lambda_+)^2}.
\]
Then \(\tau=1-U/V\), and \(\lambda_-^2+4\tau\) is \((4+\Psi(\lambda_+)^2)(V-\Gamma)/V\), a square. Its character test is therefore a Paley kernel with one actual **front-only** pole \(\Gamma\) against the actual rear \(V\), up to row/column characters. The missing issue is whether this change of front coordinate may collapse an entire true fan. It cannot for polynomial replay:

**Uniform exact fibre.** For any specified nonzero rational \(\Gamma\) realized at polynomial height, only \(M^{o(1)}\) true front triples at the given common cell have this value. If \(\Psi\) is constant, \(U\) is fixed and the assertion is the usual one-literal-tip divisor bound. Otherwise take \(h=\deg\Psi\ge1\), write \(j=d_0J,\ k=d_0K\) with \(d_0>0,\ \gcd(|J|,|K|)=1\), and put
\[
 X=d_0JK,\quad P_\circ=Jk_c-sK,\quad
 \Psi(P_\circ/X)=N/(H X^h),\quad
 N=\sum_{i=0}^h C_i P_\circ^i X^{h-i},\quad C_h\ne0
\]
with a fixed denominator \(H\). Write \(\Gamma=G/H_1\). It is nonzero because \(U\ne0\), and \(4+\Psi(\lambda_+)^2\ne0\) over the reals. The exact equality is
\[
 4H^2 H_1 X^{2h}(d_0^2JK-c)=G\big(N^2+4H^2X^{2h}\big).
\]
Reduce mod \(J\) and mod \(K\). Coprimality implies the nonzero integer divisibilities
\[
        J\mid G C_h^2 s^{2h},\qquad K\mid G C_h^2 k_c^{2h}.
\]
There are divisor-many signed choices, with no bound on their removed common factor \(d_0\). At fixed \(J,K\) the displayed equation is a nonzero polynomial in \(d_0\) of degree \(2h+2\), with leading term from the left and all right terms of degree at most \(2h\). Hence \(d_0\) has boundedly many possibilities. The true \(a=jk\) fixes \(f(y)=S-a\), and a specified true gap \(j\ne0\) and cubic score determine the chord by a quadratic in its center. This proves the exact fibre and also covers the true original small labelled multiplicities by genuine divisor attachment.

The same proof extends to bounded-height rational \(\Psi=P/Q\) **outside** the one exceptional exact pole \(\Gamma=-4c/(4+\Psi(\infty)^2)\) when \(\Psi(\infty)\) is finite. Indeed use the common homogenizing degree of \(P,Q\), leading homogeneous coefficients \(p_h,q_h\), and \(\Lambda=G(p_h^2+4q_h^2)+4H_1c q_h^2\). Reducing the cleared equality modulo \(J,K\) works for \(\Lambda\ne0\). At fixed \(J,K\), when \(P_\circ\ne0\), an identity in \(d_0\) would say \(\Psi(T)^2=A/T^2+B\) with \(A\ne0\) and \(B=-4c/\Gamma-4\). Such a rational square forces \(B=0\), then \(\Psi(T)=a_0/T\) and the exceptional pole is precisely \(-c\). If \(P_\circ=0\) a defined \(\Psi(0)\) is constant and no identity in \(d_0\) is possible. No assertion about the exceptional pole is needed for the polynomial result.

Thus exact crossed **polynomial** replay of just \(\lambda_-\) from \(\lambda_+\) cannot support target-sized original weighted excess: restrict to such a hypothetical sector, run the base Cartesian-density preparation, and its squareclass predictor is a product of a front-only and rear-only factor, while the \(\Gamma\) replacement has divisor-thin exact fibres and polynomial height. The \(\sqrt{\ell\ell'}\) CRT bound applies to the numerator \(V-\Gamma\) exactly as in the small-prime theorem (or use a two-front common-neighbor binary norm). No condition on the other crossed phase \(\mu\) is used here. The earlier supplied *mod p* replay is a **different** hypothesis: its identity at the original divisor-selected prime does not give this exact rational replay at independent \(\ell\). The actual existence of a small cellwise polynomial replay menu on the generic surviving source is not proved. For the native (uncrossed) true \(a,b\), the analogous \(\lambda(a,b)^2+4r\) square only becomes a one-variable test if the actual normalized phase is supplied as a bounded-degree function of \(r\); a constant exact phase has simple Kummer root \(-\lambda^2/4\ne1\), whereas a trivial gap ratio can produce an identically square test.

## 3. The actual B04 discriminants do not descend to the ratio

The [B04 leading field](support-b04-leading-discriminant-moment-bridge.md) on the first true native block \(a,b\) is
\[
 \Delta=9Q_{\rm ord}^2+12\kappa S_{\rm ord}^2-12t S_{\rm ord},
 \quad S_{\rm ord}=x_1-x_2-z+y,\quad Q_{\rm ord}=x_1^2-x_2^2-z^2+y^2 .
\]
These are ordinary moments, not the common cubic score \(S\) or the quotient \(r\). The following genuinely private-within-row \(2\times2\) source witnesses non-descent even of **squareclass**, allowing separable front/rear multipliers. Use \(f(X)=X^3,\ y=64,\ c=(22,3)\) of score 10621, \(S=262872,\ L=252251,\ q=761\). The two first chords \((12,10)\), \((9,1)\) both have exact score \(a=728\). Use the two rear rows
\[
 (z,v,w;\ p)=(90,117,104;\ 83),\qquad (171,184,114;\ 10321).
\]
At each of the four actual combinations all eight roots are distinct, all flags are attached to the true nonzero exact \(t,u\) with opposite axes open, and the union of actual roots is signed-score and derivative clean at all three marks. The true \(r=b/a\) is the same for the two different fronts in each fixed rear; the old \(H\) are computed on the same union of actual roots. But with rows indexed by the rear choice and columns by the two first chords, the leading values are
\[
          \begin{pmatrix}6889536&37896336\\-298505331&26329293\end{pmatrix}.
\]
At the independent \(\ell=17\) the signs are \(\left(\begin{smallmatrix}-&+\\+&+\end{smallmatrix}\right)\); in the first rear the second leading value is the genuine square \(6156^2\). The actual finite cubic branch at \(W=y=64\) has the known real gap \(z-y\) as a simple root. Dividing its cubic by that true known factor gives a quadratic whose discriminant has exactly the same four independent signs, since the removed derivative factor is a unit square at 17. Hence no universal squareclass identity \([\Delta]=A({\rm front})B({\rm rear})[\Phi(b/a)]\), with arbitrary separable factors and a function fixed on this common cell, can give the leading or this finite branch field: multiplying all four signs cancels each supposed factor twice. This is a tested finite obstruction to an identity, not a dispersion lower bound on the excessive B04 source. And the same first rear has two distinct actual B09 \(\lambda_+\) residues \(78,26\bmod83\), despite its common actual scores, so B09 flags cannot just be replaced by a function of the ratio either.

The exact [regression](../experiments/support_true_ratio_kummer_operator.js) tests the actual grid, its finite-root discriminants, the exact B09 pole relation and a character convolution computation for orders 2 and 3, including the exceptional operator. None of the finite fixtures purport to supply an unrestricted main proof.


## 4. Stronger exact replay count for either lower B09 phase, without pole restrictions

The preceding pole arithmetic supplies independent sign mixing even when the front replay is varied polynomially. For an **exact count** there is a more direct rear-side description, which also covers the rational exceptional pole and arbitrary front-only forecasts. In a fixed common cell and on a fixed actual rear row \((z,v,w)\), both lower B09 phases are quadratics in the actual front \(y\):
\[
 \begin{split}
 \lambda_-(Y)&=\frac{Y^2+zY+z^2+\kappa}{Q(v,w)}
                   -\frac{z-Y}{v-w},\\
 \mu_-(Y)&=\frac{Y^2+wY+w^2+\kappa}{Q(z,v)}
                   -\frac{Y-w}{z-v},\qquad
 Q(x,y)=x^2+xy+y^2+\kappa .
 \end{split}
\]
These are the lower crossed phase in its actual unreversed \(R_-=(v,w,z,y)\) orientation. The exact denominators are nonzero in the original open branch. If the coefficients of the first quadratic are \(A_0,B_0,C_0\), they give
\[
     2A_0 z^2-B_0z+A_0\kappa=C_0,\qquad
     1/(v-w)=B_0-A_0z.
\]
Thus at most two \(z\)'s occur at a given quadratic; then a specified nonzero true gap and exact \(f(v)-f(w)=f(z)-L\) give at most two actual companion chords. For the second quadratic the same calculation gives \(2A_0 w^2-B_0w+A_0\kappa=C_0\), then \(1/(z-v)=A_0w-B_0\); its prescribed score is \(f(z)-f(v)=L-f(w)\). Each exact quadratic code has bounded physical multiplicity. For either phase a pair of **different** rear codes can agree at at most two literal \(y\)'s, and any such \(y\) has divisor-many true front triples.

Consequently **any exact front-only** predicted value of either lower phase, even an arbitrary table reading the complete front three-root record in the given common cell, gives \(O(M^{o(1)}(G\sqrt F+F))\) true pairs in that cell. To see the count group the boundedly many identical rear codes and use the two-different-rear common-neighbor estimate, followed by Cauchy on forward degrees. A menu of \(J\) full-front-only values gives the same bound times \(J\) by splitting choice indices. Sum \(G\sqrt F\) using \(\sum FG\le T\), \(\sum G\le n^5\) from the original reslice, and attach the two true old marks after the scalar count. This gives raw
\[
                 O\!\left(M^{o(1)}J\big(\sqrt{Tn^5}+n^5\big)\right),
\]
with all four original inverse-pad floors applicable. In particular exact affine or polynomial replay with *any* front-only coefficients, or an exact rational forecast at its previously exceptional pole, is already payable for this count if the prediction actually depends only on the front and common cell. For an analytic change of coordinates its pole fibres are a separate issue; §2 gives the precise bounded-polynomial guarantee. None of this gives the old modulo-p replay for free: two arbitrary rear rows on the original source are tested at their own genuinely different native primes, and equality of their predicted values modulo those different primes does not amount to equality of two exact quadratics at \(y\).
