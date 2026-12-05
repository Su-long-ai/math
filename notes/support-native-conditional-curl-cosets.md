# The full native four-curl birthday has the ambient scale, even conditional on nonzero increments

This is a completion theorem over the full **true cubic target level**, and not an approximation of the sparse integer distribution. At a fixed odd prime, two fixed genuine source rows give \(p^2/\ell+O_\ell(p^{3/2})\) completed targets for **each** literal horizontal increment and **each** multiplicative coset of the genuine relative word, for any fixed \(\ell\mid p-1\). In particular the quadratic birthday floor at fixed sources occurs on the actual native field equations, not just on an artificial random model. Compare [the original-weight adaptive native receiver](./support-native-two-horizontal-increments.md), which uses sparse original integer rows and does not assert such asymptotic uniformity.

## 1. Every increment gives a geometrically integral raw surface

Over a field \(k\) of characteristic \(>3\), let the true fixed source quartets be \(E=(x,y;u,v)\) and \(E'=(x',y';u',v')\), with the same score level \(t\) (which may be \(0\) in the field). Use their upper and lower gaps \(J,K\) and \(J',K'\), and upper scores \(G,G'\). Assume
\[
 JJ'KK'\ne0,\quad J\ne J',\quad K\ne K',\quad JK\ne J'K',
       \quad G\ne G',\quad f'(x)\ne0,\quad f(x)\ne f(x').
\]
Let \(F=(X,Y;U,V)\) be a target at the same literal level (if a physical transpose is desired, this denotes its already transposed target). On the live gap chart set \(r=X-Y,\ s=U-V,\ g=f(X)-f(Y)\). As in the earlier note,
\[
 a=1+\frac J{r-J}+\frac K{s-K},\quad
 a'=1+\frac {J'}{r-J'}+\frac {K'}{s-K'},\quad
 \Delta=(g-G)a-(g-G')a'.
\]
Fix arbitrary \(h\in k\), including zero. Away from \(a-a'=0\), the equation \(\Delta=h\) solves
\[
 g=\frac{h+Ga-G'a'}{a-a'} .
\]
The raw target over the gap plane is the simultaneous double cover of midpoint coordinates \(M_1=X+Y,M_2=U+V\),
\[
 M_1^2=\frac{4g-r^3-4\kappa r}{3r},\qquad
 M_2^2=\frac{4(g-t)-s^3-4\kappa s}{3s}.
\]
The two radicands have separate odd poles along \(r=0\) and \(s=0\). In fact at \(r=0\) one has
\[
 g(0,s)=\frac{h(s-K)(s-K')+GK(s-K')-G'K'(s-K)}{(K-K')s}.
\]
This is not identically zero: its quadratic term forces \(h=0\), and then its constant numerator term forces \(G=G'\), forbidden. It has growth degree at most one at \(s=\infty\), so the other radicand is nonzero and finite at generic \(r=0\). At \(s=0\) exchange the gaps and apply the same argument to \(g-t\); indeed replacing \(g,G,G'\) by \(g-t,G-t,G'-t\) preserves the equation. Thus the radicands are independent in squareclasses even over \(\bar k(r,s)\). The displayed covers are monic finite free over the live base and their generic algebra is a field, hence the live raw cover is geometrically integral.

There is no further two-dimensional component on \(a=a'\). At such a point one must have \(a=a'=h/(G'-G)\). For any value \(c\), the equation \(a=c\) is the irreducible bidegree \((1,1)\) curve
\[
 (1-c)rs+cKr+cJs-(1+c)JK=0;
\]
the coefficient matrix determinant is \(-JK\). This includes irreducible affine-line cases when the bidegree extends to the projective product. Two such curves for \(a,a'\) at the same \(c\) are not identical: if \(c=0\) compare \(JK\), if \(c\ne0,1\) compare the two gap coefficients, and if \(c=1\) proportional gap coefficients also force equality because the nonzero product constant scales quadratically instead of linearly. Their intersection is finite; its remaining \(g\)-fibres have dimension at most one and bounded degree. Deleting or restoring them costs \(O(p)\) points in a finite-field completion. One may require \(H(E,F),H(E',F)\ne0\): neither is identically zero on the large component, as neither equation \(rs=P\) nor \(g=G\) holds identically. Indeed if \(g=G\) then \(h=(G'-G)a'\) would vary, and similarly for \(E'\).

## 2. A private simple zero on each prescribed increment surface

Use the literal two horizontal factors
\[
 \phi(a,b;c,d)=(f(c)-f(a))\frac{(a-b)Q(c,d)-(c-d)Q(a,b)}
                                  {(c-a)Q(d,b)-(d-b)Q(c,a)},\quad
 Q(a,b)=a^2+ab+b^2+\kappa.
\]
The fixed source vertical factors of the full ratio are constants, and the actual target vertical factor cancels exactly. Denote the ratio of the remaining products by
\[
 W=\frac{\phi(x,y;X,Y)\phi(u,v;U,V)}
          {\phi(x',y';X,Y)\phi(u',v';U,V)}.
\]
For each \(h\) consider the head boundary \(X=x\), and let \(r\to\infty\). Then \(Y=x-r\), \(g=f(x)-f(x-r)\sim r^3\). Write \(a-a'=R(r)+S(s)\) with \(R(r)=(J-J')r/((r-J)(r-J'))\), \(S(s)=(K-K')s/((s-K)(s-K'))\). Divide the cleared \(\Delta=h\) by the leading \(g\)-scale at \(1/r=0\). At \(s=0\) the resulting equation has initial term \(S(s)\), with \(S'(0)=(K-K')/(KK')\ne0\). The formal implicit function theorem gives a branch
\[
 s=-\frac{(J-J')KK'}{K-K'}\,r^{-1}+O(r^{-2}).
\]
This is valid for every \(h\); \((-Ga+G'a'-h)/g\) has order at least three in \(1/r\) on this chart. On either geometric lower midpoint lift \(U,V\sim c_0r^2\) with \(c_0\ne0\). The derivative of the actual horizontal-difference equation with respect to \(s\) is nonzero on the branch, of leading order \(g S'(0)\). The lower midpoint lift is unramified there. Hence in a neighborhood of its generic point on the raw surface, fixing \(X=x\) cuts out an order-one local parameter; \(f(X)-f(x)\) has order one along this divisor.

The other literal factors are units generically along that divisor, where “unit” refers to its divisor valuation, not its auxiliary Laurent limit. For the same upper source, its \(N\) has leading coefficient \(Jr^2\), and its \(D=-(Y-y)f'(x)\ne0\). The opposite upper source has \(N'\sim J' r^2\), \(D'\sim(x-x')r^2\), and a nonzero head-score factor. For a fixed lower source with gap \(K\), both target lower endpoints approach the same value \(w\sim c_0r^2\), with difference \(s\asymp r^{-1}\). Its \(N\sim3K w^2\). At equal lower endpoints \(w,w\) its literal denominator is
\[
 (w-u)Q(w,v)-(w-v)Q(w,u)=-2K w^2-K(u+v)w+K(uv-\kappa).
\]
The \(s\)-perturbation is \(O(s w^2)\), lower order; its head score is nonzero as well. Use \(K'\) for the other lower source. If individual complete field words are needed, require their fixed source vertical factors to be units; the target vertical factor is nonzero generically on this same branch (its \(N\) and \(D\) have leading terms of order \(r w^2\)). These tests leave a generic point of the boundary giving \(\operatorname{ord}(W)=1\). One may delete the boundary itself from the completed counting space; its order still tests the function field.

## 3. Completion and the actual limit of the implication

For each fixed \(\ell\mid p-1\), the cover \(Z^\ell=b W\) has geometrically integral degree \(\ell\) over this raw surface, for every \(b\in\mathbb F_p^\times\): the order-one place implies full Kummer degree, and constants are already algebraically closed when checking geometric integrality. Its defining complexity is bounded in terms of \(\ell\). [Ghorpade–Lachaud, Theorem 11.1 and affine Remark 11.3](https://www.math.iitb.ac.in/~srg/preprints/SingVar.pdf#page=32) give \(p^2+O_\ell(p^{3/2})\) completed points; proper deleted bounded-degree loci cost \(O_\ell(p)\). Each target in the prescribed \(\ell\)-power coset contributes exactly \(\ell\) such points, giving the claimed \(p^2/\ell+O_\ell(p^{3/2})\) per coset and per increment. This gives the same center for every \(h\), without freezing an artificial target score row. An actual angular local unit of a nonzero fixed source multiplier only permutes the cosets when the horizontal factors are native units; the shared actual target vertical multiplier cancels in the exact ratio.

Thus for two uniformly completed companion targets, exact coincidence of (increment, quadratic sign) has probability \(1/(2p)+O(p^{-2})\), on the common live chart: the \(2p\) cell counts sum to the total and each differs from their average by \(O(p^{3/2})\), so the linear error cancels in the sum of squares. The diagonal costs \(O(p^{-3})\). One can remove any fixed amount \(o(p)\) of increment labels at cost \(o(1)\) before this comparison; the modified probability is then \(1/(2(p-\#\text{removed}))+O(p^{-2})\) when the remaining alphabet is still \(\asymp p\).

## 4. The ordinary affine raw/score interval screens may be kept in this completion

The exact same asymptotic scale survives the ordinary separate *interval* screens on the four raw variables and their four cubic values, including the native head/head and tail/tail target pattern. This does not include arbitrary native unary colours or weights. Here are the needed nonconstant-phase and normalization checks.

An arbitrary linear Fourier phase for these eight variables is
\[
       L=\sum_{z=X,Y,U,V}\bigl(\alpha_z z+\beta_z f(z)\bigr).
\]
The only constant \(L\)'s on the prescribed \(h\) surface are multiples of the literal signed level (up to a harmless additive constant from affine calibrations). The independent involutions of the two midpoint covers verify this. The part odd in \(M_1\) is
\[
    M_1\left(A+B\frac{g+2r^3+2\kappa r}{3r}\right);
\]
the part odd in \(M_2\) has the analogous expression with \(g-t,s\). Since \(g\) is not a function of \(r\) alone, the first bracket can vanish only if \(A=B=0\); analogously for \(s\). For example, if \(g=g(r)\), the equation for \(h\) has separate poles at \(s=K,K'\), forcing \(g=G=G'\), impossible. After killing these two odd parts, the remaining equation is a constant plus \(c r+d s+e g\). The function \(g\) has a pole on at least one curve \(a=a'\) in the live gap plane: \(R(r)+S(s)=0\) has a one-dimensional component dominating \(r\) (both rational functions are nonconstant and their generic levels avoid all finitely excluded gap coordinates), and its \(g\)-numerator cannot vanish identically there by the \((1,1)\) test in §1. Thus \(g\) is not affine linear in \(r,s\), giving \(c=d=e=0\). These constant phases are exactly the score-level Fourier line.

For any other phase use the same fixed-\(\ell\) Kummer cover and complete the additive character of \(L\) on it (subtract at most \(O_\ell(p)\) boundary/exceptional points). The nonconstant function remains nonconstant on this finite dominant cover. A generic affine-linear slice of its bounded-degree projective model is a geometrically integral curve on which \(L\) is nonconstant. For the nonconstancy one may require the slice to meet two distinct regular geometric \(L\)-fibres in the affine open; a generic slice meets each of these curves away from its finitely many boundary points. The affine embedding includes the raw coordinate functions, so the total pole degree of \(L\) on the normalized curve is bounded in terms of \(\ell\). In sufficiently large characteristic a nonconstant such function has a pole of order \(<p\) and is not Artin–Schreier. As in the [bounded-degree completion proof](https://github.com/Su-long-ai/math/blob/157c71833fbb8640f896d7dea1eb89c700584364/notes/support-original-pointwise-full-v-carriers.md#4-the-whole-completed-gram-not-the-mass-of-the-private-divisor), fixed-complexity Bertini/elimination allows a pencil over \(\mathbb F_p\) with \(O_\ell(1)\) bad slices, and Grothendieck–Ogg–Shafarevich plus [Deligne, Weil II, Theorem 3.3.1 and Corollary 3.3.3](https://pmihes.centre-mersenne.org/item/10.1007/BF02684780.pdf) give \(O_\ell(\sqrt p)\) on each good curve. Thus each non-level Fourier mode is \(O_\ell(p^{3/2})\), uniformly in the individual Fourier coefficients, \(h\), and the fixed power coset.

The normalized additive Fourier \(\ell^1\) norm of an interval indicator is \(O(\log p)\), by its geometric sum; an affine bijection permutes coefficients and multiplies unit phases. Fourier expansion of the eight literal interval masks therefore gives
\[
      \#\text{completed live targets in a given \(h\) and coset}
            =\rho\,p^2/\ell+O_\ell(p^{3/2}\log^8(2p)).
\]
Here \(\rho\) is explicitly the product of the four raw interval densities and the density of the four chosen score intervals in the full score-level hyperplane. The principal Fourier line simply computes that latter hyperplane density. Its own errors sum to \(O_\ell(p^{3/2}\log^8(2p))\) by the same norm bound. On the true native \(t=0\bmod p\) transpose with a head/head and tail/tail choice of fixed positive relative widths, the score density is bounded below by a constant. Indeed if the two fixed score intervals are \(I,J\), the condition is \(s_1-s_2=s_3-s_4\), equivalently \(s_1+s_4=s_2+s_3\) with \(s_1,s_2\in I,\ s_3,s_4\in J\). Cauchy gives at least \((|I||J|)^2/p\) such score points. The lower bound is preserved by the same affine score reparametrization on both types. Consequently a uniform completed target on the actual **interval** screens also has birthday \(1/(\ell p)+O_\ell(p^{-2}\log^{16}(2p))\), by the same second-moment cancellation.

This remains a **complete** field benchmark conditional on the displayed source gates. It does not approximate the original sparse integer \(p\mid t\) law, permit arbitrary extra native colours or weights, or identify angular observations with field characters at nonunit horizontal factors. A normalization-matched lower beyond the birthday contribution is still missing.

[Exact native regressions](../experiments/check_support_native_conditional_curl_cosets.js) test the literal horizontal denominator, exact source levels, true target midpoint lifts, and all completed increments and quadratic cosets in several fields.
