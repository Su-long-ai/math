# Frozen opposite gap at a fixed root: arithmetic pitch and an absolute-score/one-chord deletion

This isolates a real remaining horizontal carrier in the exact matching-product lane. It does not claim that the original source supplies a frozen gap or that either cut covers every horizontal carrier.

## 1. The true integer pitch at a fixed opposite root and gap

Use integral depressed coordinates \(f(X)=X^3+\kappa X\) (omit its fixed scaling primes). Freeze the actual first quartet, hence \(t\ne0\), and one actual root \(x\) of its opposite quartet. Suppose an exact directed gap \(k=z-w\ne0\) of the disjoint second chord has been supplied. Put \(C=f(x)-t,\ S=z+w\), so the remaining actual root \(y\) and sum \(S\) satisfy
\[
 f(y)\equiv C \pmod{|k|},\qquad
 3kS^2=4(C-f(y))-k^3-4\kappa k .
\]
For pure cubes and \(C\ne0\), put \(g=\gcd(|k|,C)\). There are divisor-many progressions containing the permissible \(y\)'s, each of pitch at least a constant times \(|k|/g^{2/3}\). To see this, write \(p^e\Vert k\), \(c=v_p(C)\). If \(c\ge e\), then \(p^{\lceil e/3\rceil}\mid y\). Otherwise any solution requires \(c\equiv0\pmod3\), \(y=p^{c/3}y_0\) with \(y_0\) a unit solving a unit cube congruence modulo \(p^{e-c}\). For each unit solution class (at most three, also up to an absolute factor at \(3\)), the \(y\) pitch is \(p^{e-2c/3}\). CRT gives the claim.

For a general fixed \(\kappa\), put \(\Delta=-4\kappa^3-27 C^2\ne0\), the discriminant of \(f(Y)-C\). A slightly weaker uniform pitch is
\[
 \gg |k|/\gcd(|k|,\Delta^2).
\]
By the resultant Bézout identity any solution modulo \(p^e\) with \(e>v_p(\Delta)\) has derivative valuation at most \(v_p(\Delta)\). When \(e>2v_p(\Delta)\), the strong Hensel lemma lifts it to a \(p\)-adic root agreeing modulo \(p^{e-v_p(\Delta)}\); there are at most three such roots. When \(e\le 2v_p(\Delta)\), ignore that prime component, which agrees with the claimed weaker pitch. CRT again gives divisor-many progressions. The pure \(C=0\) and general \(\Delta=0\) exceptions restrict actual \(x\) to \(O(1)\) values **at each already given \(t\)**; choosing \(y\) there and then using the binary score divisor bound costs only \(M^{o(1)}n\) per first quartet, independent of the number of predicted gaps.

If any one progression has \(O(U)\) possible integer \(y\)'s in the true range and \(S=O(M)\), the displayed cubic-in-\(y\), quadratic-in-\(S\) curve is absolutely irreducible (the cubic is not a square over \(\overline{\mathbf Q}(y)\)). After substituting the progression it is still cubic in its varying parameter and quadratic in \(S\). The unequal-box affine curve estimate as stated in [Browning–Heath-Brown, equation (3)](https://citeseerx.ist.psu.edu/document?doi=5dfbe452018e5be6f081908f7e61554e45830cb3&repid=rep1&type=pdf#page=2) gives \(M^{o(1)}(1+\sqrt U)\) solutions, since its monomial scale is at least \(M^2\). The fixed gap and exact sum then read \(z,w\). For pure cubes the resulting bound for the already pinned \((F,x,k)\) is
\[
 M^{o(1)}
 \left(1+\sqrt{M\, g^{2/3}/|k|}\right)
\]
and the analogous general bound has \(g^{2/3}\) replaced by \(\gcd(|k|,\Delta^2)\). In particular at genuine full-height \(|k|\asymp M\) with small indicated gcd this is subpower. No estimate for a moving Mordell rank is being assumed.

The same-gap obstruction cannot be removed by switching the two opposite matchings at this fixed root. Put \(J=x-z,\ K=y-w\), with \(k=k_0\) still fixed. The literal alternate gap equation is
\[
 \Phi(J,K)=f(x)-f(x-J+K-k_0)-f(x-J)+f(x-J-k_0)-t=0 .
\]
At \(K=0\) it specializes to \(f(x)-f(x-J)-t\), exactly the divisor polynomial. Thus the coprime resultant test becomes identically resonant, not a new charge on that branch.

## 2. A global mask with one absolute divisibility and one disjoint matched score

There is an unconditional scalar deletion applicable to part of the large-gcd branch above. Work on the true clean original roots, omit \(f(y)=0\) and zero scored chords, and write
\[
 E=\int_{\mathbf R/\mathbf Z}|S_A|^8,\quad
 m_g=\#\{y\in A:g\mid f(y)\ne0\},\quad
 W_g=\#\{(z,w)\in A^2:g\mid f(z)-f(w)\ne0\}.
\]
The true nonzero integer labels give \(\sum_{g\ge2} m_g\ll L n\) and \(\sum_{g\ge2}W_g\ll Ln^2\) by divisor attachment. Mark an original quartet if one specified actual root \(y\) belongs to the absolute zero-score residue modulo some \(g\ge2\), and a disjoint directed true chord \((z,w)\) has its nonzero score divisible by that \(g\). The fourth actual root \(x\) is free. Signs and finitely many alternate positions can be handled separately. No condition \(g\mid t\) is being imposed.

Let \(S_{0,g}\) be the root sum on those \(m_g\) actual roots and let \(G_g\) be the true nonzero matched score chord sum. The actual \(g\)-marked four-block coefficients are counted by \(S_A\overline{S_{0,g}}G_g\) (or the indicated signed conjugates). By expanding the squared norm and putting \(r_g(u)\) for the binary \(g\)-matched score multiplicities,
\[
 \|S_A G_g\|_2^2
 \ll L(nW_g+W_g^2).
\]
Indeed the equal-score contribution to the two \(G_g\)'s is \(\le n\sum_u r_g(u)^2\ll L n W_g\). For distinct scores \(u,v\) the completing nonzero difference of the two free \(S_A\) endpoints has divisor-small multiplicity, so the rest is at most \(L W_g^2\). Taking \(S_{0,g}\) in \(L^\infty\) costs only \(m_g\). The triangle inequality therefore gives
\[
 \left\|\sum_{g:\ W_g\le n^{3/2}}S_A\overline{S_{0,g}}G_g\right\|_2
 \ll L n^{5/2}.
\]
A union of actual marks is bounded by the nonnegative sum of their Fourier coefficients. Pairing with the real opposite quartets at their true equal score by Parseval and Cauchy gives an original global upper \(L n^{5/2}\sqrt E\), which is \(o(E)\) on any assumed fixed-power excess \(E\ge n^{5+\delta}\). This argument does not apply divisor multiplicity at the total \(t\); the triangle inequality is the price used instead. In fact one can replace \(n^{3/2}\) by \(n^{3/2+\delta/2-\epsilon}\) on a fixed-power excess, or independently delete the sector \(m_g\le n^{1/2+\delta/2-\epsilon}\) using \(\sum W_g\ll Ln^2\).

Apply this directly to §1: any true divisor \(g\mid\gcd(k,f(x)-t)\) also divides \(f(y)\) and \(f(z)-f(w)\). Thus any such divisor with the quoted low \(W_g\) (or low \(m_g\)) lies on a globally payable sector of the original records. In the remaining records all eligible common divisors must already belong to the heavy score-cell collection, of size at most \(Ln^{1/2}\) under the basic \(W\) threshold. This does **not** show that every large gcd produces a cold divisor, nor does the genuine original mark \(p\mid t\) imply that either congruence in this mask holds by itself. Beyond this typed sector the resonant large-gcd horizontal carrier and the first-quartet product supplier remain open.

[Exact pitch/resonance regression](../experiments/support-frozen-opposite-gap-pitch.mjs) checks pure and nonpure Hensel covers and the literal alternate-matching identity on 78,186 finite cases.
