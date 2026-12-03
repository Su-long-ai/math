# One power of quadratic resolvent 3-torsion controls true cubic-line rows

Let \(F\in\mathbb Z[s]\) be a cubic of nonzero discriminant \(\Delta\). Its coefficients and the actual integers \(s,z\) have height at most a fixed power of \(M\ge2\). For each fixed \(\epsilon>0\), the number of actual solutions \(z^3=F(s)\) obeys
\[
 \#\{\text{true }(s,z)\}\ll_\epsilon
 M^\epsilon\,\big|\operatorname{Cl}(\mathbb Q(\sqrt{\Delta}))[3]\big| . \tag{1}
\]
For square \(\Delta\), interpret the field as \(\mathbb Q\). The constants are uniform at fixed height exponent. This replaces the smaller unspecified power of the point count in [the Mordell-height route](support-pure-single-line-quadratic-torsion.md); it is still a bound on one literal line and one literal offset, not a synchronizing supplier across many unrelated fans. No assumption on the factorization type of \(F\) is necessary. The argument counts actual unramified class 3-torsion, not all ramified characters or a rank assertion without a group comparison.

## 1. Cube-class chart of an actual irreducible factor

Write \(F=\lambda\prod f_j\) into distinct primitive integral factors, with nonzero integral content \(\lambda\). For a factor \(f\) of degree \(d\) with leading coefficient \(A\), write \(\theta=A\rho\), where \(\rho\) is one of its roots, and \(K=\mathbb Q(\theta)\). The monic polynomial
\[
 h(T)=A^{d-1} f(T/A)
\]
is integral and irreducible, and the true element \(\alpha_s=A s-\theta\) satisfies
\[
 N_{K/\mathbb Q}(\alpha_s)=A^{d-1} f(s).
\]
Omit the at most three zero scores. Outside the rational primes of the leading coefficients, content, mutual resultants and \(\operatorname{disc}h\), the valuation of \(f(s)\) is divisible by three: only this factor may vanish modulo that prime. At such a prime \(p\), if a prime ideal above \(p\) divides \(\alpha_s\), then the factor of \(h(T)\bmod p\) corresponding to it is the simple degree-one factor \(T-As\). By the Dedekind prime decomposition (the excluded polynomial discriminant includes the order index), there is at most one such prime, with residue degree one and ramification index one. Its valuation of \(\alpha_s\) is therefore exactly the rational valuation of the norm, hence divisible by three.

Let \(S\) be the primes of \(K\) over the excluded rational primes. The actual classes of \(\alpha_s\) in \(K^*/K^{*3}\) are in the subgroup with valuations divisible by three off \(S\). Its cardinality is at most
\[
 3^{O(1+|S|)}\,|\operatorname{Cl}(K)[3]|.
\]
Indeed, taking fractional ideals of the \(S\)-integer ring and dividing their exponents by three maps that subgroup onto the \(S\)-integer class 3-torsion; the kernel is its unit group modulo cubes. Dirichlet's unit theorem bounds the latter by \(3^{O(1+|S|)}\), and localization cannot increase the 3-rank of a finite class group. The excluded rational primes divide fixed nonzero integers of polynomial height. Thus the \(3^{O(1+|S|)}\) factor is \(M^{o(1)}\), including the ramified and small-prime cases. For a rational linear factor this chart count is simply \(M^{o(1)}\).

## 2. Uniform actual count in a chart by a two-term S-unit equation

If \(F\) has an irreducible factor of degree at least two, take a fixed populated chart for this factor and choose one *actual* \(s_0\) in it. For every \(s\) in that chart there is \(u\in K^*\) with
\[
 As-\theta=(As_0-\theta)u^3.
\]
Choose two distinct embeddings of \(\theta\) into a splitting field and let \(B_1,B_2\) be fixed chosen cube roots of \(As_0-\theta_1,As_0-\theta_2\), multiplied by the two corresponding conjugates of \(u\). Then
\[
 B_1^3-B_2^3=\theta_2-\theta_1\ne0 .
\]
If all factors are rational linear, use two distinct factors instead; after multiplying the two sides by the opposite nonzero leading coefficients to equate their \(s\)-terms, the same identity holds with the fixed nonzero difference of the scaled roots. This costs only two divisor-small rational cube-class menus. No degenerate zero score is in any chart.

Work in the compositum of the root splitting field, the cube roots of the two fixed constants, and the cube roots of unity. Its degree is bounded (at most \(108\)); none of its degrees depends on \(M\) or the varying actual row. The \(\gamma_i=As_0-\theta_i\), the scaled constants in the linear case, and the nonzero differences of roots are all algebraic integers of polynomial height in every embedding. The support of their rational norm integers has \(o(\log M)\) primes. Include all primes of the compositum above this support, and above the original excluded primes, calling this enlarged set \(S'\). The conjugates of \(u\) are integral outside \(S'\), since their cubes are ratios of integral elements whose fixed denominator is a unit there. The chosen cube roots of the fixed integral constants are integral. Thus for \(\zeta^3=1\), \(\zeta\ne1\), each of
\[
 L_0=B_1-B_2,\qquad L_1=B_1-\zeta B_2,\qquad L_2=B_1-\zeta^2B_2
\]
is integral outside \(S'\). Their product is the fixed nonzero right side of the difference of cubes, a unit there. Hence all three are nonzero \(S'\)-units.

The exact linear relation is
\[
 (\zeta-\zeta^2)L_0+(\zeta^2-1)L_1+(1-\zeta)L_2=0.
\]
Dividing by \(L_2\) with the indicated nonzero coefficient gives a two-term equation equal to one in \((L_0/L_2,L_1/L_2)\). Neither term can vanish, so the equation is nondegenerate in the sense of [Evertse–Schlickewei–Schmidt, Theorem 1.1](https://arxiv.org/pdf/math/0409604). The rank of the direct product of the two \(S'\)-unit groups is \(O(1+|S'|)=o(\log M)\). The theorem therefore gives \(M^{o(1)}\) actual ratio pairs, uniformly in the coefficients. The fixed product \(L_0L_1L_2\) recovers \(L_2^3\), hence gives at most three possible \(L_2\)'s for each pair. Two linear factors recover \(B_1,B_2\), and their cubes determine \(s\). For each \(s\) there is at most one real signed cube root \(z\). This proves the subpower chart bound without picking generators of arbitrarily large unit height.

Together Sections 1–2 give \(M^\epsilon|\operatorname{Cl}(K)[3]|\) in the irreducible cubic case. For a linear times an irreducible quadratic, use the quadratic factor alone in Section 2; its field is exactly \(\mathbb Q(\sqrt{\Delta})\), since the discriminant of a product includes the square of the resultant. When all roots are rational the chart bound is already \(M^\epsilon\).

## 3. Why an irreducible cubic loses only one power of its quadratic resolvent

For completeness here is a direct elementary inequality sufficient for (1), in the range of the stronger classical [Gerth comparison](https://www.impan.pl/en/publishing-house/journals-and-series/acta-arithmetica/all/30/4/101033/ranks-of-3-class-groups-of-non-galois-cubic-fields).

In the \(S_3\) case let \(E\) be the normal closure of the cubic root field \(K\), and \(L=\mathbb Q(\sqrt{\Delta})\) the quadratic fixed field. Choose \(\sigma\) of order three and \(\tau\) of order two with \(K=E^{\langle\tau\rangle}\) and \(\tau\sigma\tau^{-1}=\sigma^{-1}\). Let \(t\) be the number of prime ideals of \(L\) ramifying in \(E/L\). Rational ramified primes divide the nonzero polynomial discriminant of the monic order above: outside it the roots lift into the maximal unramified local extension. Thus \(t\ll\omega(|\operatorname{disc}h|)=o(\log M)\), without any bound on conductor valuations or artificial assumption of tame ramification.

Put \(\mathcal A=\operatorname{Cl}(E)^{\sigma}\) and \(B=\mathrm{im}(\operatorname{Cl}(L)\to\operatorname{Cl}(E))\subset\mathcal A\). Strongly ambiguous classes (those with a \(\sigma\)-fixed ideal) modulo \(B\) are generated by the ramified prime classes, so have 3-rank at most \(t\). To see this, an invariant product over a split prime orbit is the extension of the lower prime; an inert prime is itself that extension; and a ramified prime's third power is that extension. The remaining quotient of ambiguous by strongly ambiguous classes injects into \(O_L^*/N_{E/L}(O_E^*)\): for a fixed class with representative \(\mathfrak a\), choose \(\eta\) with \(\sigma(\mathfrak a)/\mathfrak a=(\eta)\), and take \(N_{E/L}\eta\) modulo norms of units. Telescoping the ideals makes this norm a unit of \(L\). Choices of \(\eta\) change it only by a unit norm, and change of ideal representative contributes a telescoping norm one. If the class maps to zero, adjust \(\eta\) by a unit to make its norm one; Hilbert 90 gives \(\eta=\sigma(\beta)/\beta\), and then \(\mathfrak a/(\beta)\) is an invariant representative. This proves the injection. The norm-unit quotient is killed by three (units from \(L\) have norm equal to their cube) and has bounded rank by Dirichlet. Hence \(\mathcal A/B\) has 3-rank \(O(t+1)\). The base image \(B\) is \(\tau\)-stable and \(\tau\) acts on it by inversion, since quadratic conjugation in \(L\) inverts ideal classes.

Let \(V=\operatorname{Cl}(E)[3]\) as an \(\mathbb F_3\)-space, \(D=\sigma-\sigma^{-1}\). Then \(D^3=0\), \(D\tau=-\tau D\), and \(\ker D=V^\sigma=\mathcal A[3]\). For the kernel equality, \(\sigma+1\) is invertible on \(V\) because \(\sigma\) is unipotent. With superscripts \(+,-\) for the \(\tau\) signs, the quotient calculation gives
\[
 \dim(\ker D)^+\ll t+1,\qquad
 \dim(\ker D)^-\le\dim\operatorname{Cl}(L)[3]+O(t+1).
\]
In the first bound the plus part has trivial intersection with \(B\); in the second the \(B[3]\) intersection has dimension at most the 3-rank of the original base class group. For the filtration by \(\ker D,\ker D^2,\ker D^3\), the map \(D^j\) embeds \(\ker D^{j+1}/\ker D^j\) into \(\ker D\) with sign change \((-1)^j\). Taking plus parts is exact, as \(\tau\) has order two in odd characteristic. It follows that
\[
 \dim V^+\le 2\dim(\ker D)^+ + \dim(\ker D)^-
 \le \dim\operatorname{Cl}(L)[3]+O(t+1).
\]
Extension of ideals from \(K\) to \(E\) injects its class 3-torsion into \(V^+\), because the norm back composed with extension is multiplication by two. This proves the desired coefficient one on the resolvent 3-rank. Merely bounding all of \(V\) by three times its fixed space would lose this coefficient.

If the irreducible cubic is cyclic, use the same ambiguous-ideal and norm-unit argument for \(K/\mathbb Q\) directly; the base image is trivial. Since \((\sigma-1)^3=0\) on the class 3-torsion, its rank is at most three times the fixed-space dimension, now \(O(\omega(|\operatorname{disc}h|)+1)\). This costs \(M^\epsilon\) and covers square discriminant. Combining with Sections 1–2 proves (1).

## 4. Exact implications and scope

For a power-rich actual supplied line the quadratic field must carry \(M^{-\epsilon}\) times the actual row count in class 3-torsion, for every fixed \(\epsilon>0\). Scholz gives the reflected field the same bound up to a factor three. The two norm-fibre statements of [the quadratic torsion note](support-pure-single-line-quadratic-torsion.md#5-dual-field-fibre-parallel-lines-at-one-exact-shift) now have a Davenport–Heilbronn budget \(M^\epsilon X/K\), rather than \(M^\epsilon X/K^c\), whenever the fundamental field height is at most \(X\) and the true count per carrier is at least \(K\gg M^\nu\). The same lack of a favourable fundamental-height supply remains. No unverified bound for 3-torsion on a thin polynomial-image family has been used.

[Exact regression](../experiments/check_support_cubic_quadratic_resolvent_descent.js) verifies scaled norms on literal pure-cubic rows, many actual irreducibility witnesses, the factored cubic and two-term unit relation over \(\mathbb Z[\zeta]\), and the sign dimension inequality on nilpotent chains. It does not attempt to certify the class groups of the example fields or replace the primary S-unit theorem.
