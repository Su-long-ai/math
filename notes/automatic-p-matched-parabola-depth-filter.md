# Exact depth filter for a regular automatic-p matched parabola

This is an arithmetic exclusion inside the [automatic own-stride branch](matched-parabola-variable-defect-directions.md). It is not an averaged upper for arbitrary open paths. In the regular case below it excludes exact scalar depths \(2,4,5\) and controls the deep terminal part. It also makes precise why purely local \(p\)-adic information does not itself eliminate level depth one.

Use a rational variable-ordinary-defect parabola at exact level \(d\ne0\), on an integer-valued parameter lane. Suppose the *actual own \(p\) matching* is also the matching of the direction at infinity. Take an inert \(p>7\), put the two half-gaps \(u,v\) and midpoints \(S,W\) in this pairing, and make the following conditions:
* both half-gap polynomials are linear and automatically divisible by \(p\) (as polynomials in the integer parameter, at \(p\));
* the parameter slopes of both divided half-gaps \(u/p,v/p\) are \(p\)-units;
* the two midpoint quadratic leading terms are \(p\)-units, with ratio \(\rho\not\equiv\pm1\bmod p\).

The lane polynomials have denominators dividing two, harmless at these primes. All the changes below are \(p\)-integral and have unit parameter slope. The exact leading-degree comparison gives \(v/p=\rho^2(\phi-u/p)\) for one rational constant \(\phi\), nonzero because otherwise both gaps vanish at the same rational parameter and \(d=0\). Put \(h=v_p(\phi)\ge0\). Then
\[
\begin{array}{c|c}
h&v_p(d)\\ \hline
0&1\\
1&\ge6\\
2&3\text{ or }7\\
h\ge3&h+5
\end{array}
\tag{1}
\]
All valuations are of true rational functions/coefficients obtained from the exact level identity, not estimates for congruence-only score lifts. In particular, under the stated hypotheses \(v_p(d)=3\) can only occur at \(h=2\).

## 1. Exact polynomial equations

Let \(t=u/p-\phi/2\), so \(u=p(t+\phi/2)\) and \(v=p\rho^2(\phi/2-t)\). In this parameter write the average and difference of the normalized midpoints as
\[
 \mathcal P(t)=(S+\rho W)/2=A t^2+B t+C,\qquad
 \mathcal Q(t)=(S-\rho W)/2=q_1t+q_0 .
\]
All displayed scalar coefficients are \(p\)-integral, with \(A\) a unit. The exact fixed-score equation
\(uS^2+vW^2+(u^3+v^3)/3=d/6\)
becomes
\[
 4t\mathcal P\mathcal Q+\phi(\mathcal P^2+\mathcal Q^2)
  =G t^3-\phi Jt^2/2+3G\phi^2 t/4 +D-\phi^3 J/24 ,
\]
where \(D=d/(6p)\), \(G=p^2(\rho^6-1)/3\), and \(J=p^2(1+\rho^6)\). The \(t^4,t^3\) equations give
\[
  q_1=-\phi A/4,\qquad q_0=(g-\phi B)/4,\qquad g=G/A.
\]
The remaining nonconstant equations and the exact constant are
\[
\begin{split}
 \phi A C+g B+\phi^3 A^2/16&=-\phi J/2,\\
 (\phi B+g)C+\phi^3 A B/8&=7\phi^2 G/8,\\
 D&=\phi(C^2+q_0^2)+\phi^3 J/24.
\end{split}
\tag{2}
\]
Because cubing permutes \(\mathbb F_p\), the stated \(\rho\) condition implies \(v_p(G)=v_p(g)=2\); also \(v_p(J)\ge2\).

* If \(h=0\), reduce (2) modulo \(p^2\), where \(G,g,J\) vanish. The first equation gives \(C\equiv-\phi^2 A/16\), the second then gives \(B\equiv0\) modulo \(p^2\), and the last yields
\[
 D\equiv \phi^5 A^2/256\pmod {p^2},\qquad
 \mathcal P\equiv A(t^2-\phi^2/16),\quad \mathcal Q\equiv-\phi A t/4\pmod{p^2}.
\]
Thus \(D\) is a unit. This is the exact first lift of the usual finite-field polynomial Pell profile.
* If \(h=1\), the first equation shows \(p\mid C\). If \(B\) were a unit, the second would give \(v_p(C)=2\), because the coefficient \(\phi B+g\) has valuation one and its right-hand difference has valuation three. But then the first equation would have a unique valuation-two term \(gB\), impossible. Thus \(p\mid B\), and the first now gives \(p^2\mid C\). Also \(p^2\mid q_0\), so the constant identity gives \(v_p(D)\ge5\).
* If \(h=2\), reduce the first two equations divided by \(p^2\) modulo \(p\). If \(C\) is a unit then the last equation has unique leading term \(\phi C^2\), so \(v_p(D)=2\). Otherwise the first equation also makes \(B\) a nonunit; the second gives \(v_p(C)=4\) since \(\phi B+g\) has valuation two while its right-hand difference has valuation six. Also \(q_0\) has valuation two. Thus \(v_p(D)=6\).
* If \(h\ge3\), the first equation gives \(v_p(B)\ge h-2\). Hence \(\phi B+g\) and \(q_0\) have valuation two. In the second equation the right-hand difference has valuation \(2h+2\), since \(v_p(\phi^3 B)\ge 4h-2>2h+2\). It follows that \(v_p(C)=2h\). In the last equation the unique leading term is \(\phi q_0^2\), of valuation \(h+4\).

This proves (1). The conclusion need not extend to \(\rho\equiv\pm1\bmod p\): it is important that \(v_p(G)=2\) in this argument.

## 2. True mixed upper for the depth-at-least-ten terminal part

Suppose the actual outer block is an \(m\)-stride pair as in the [coherent inverse](coherent-third-modulus-crt-path.md). On typical \(m\)'s one has \(W_m\ll M^\eta n^2/R_0\) for its true one-chord count, where \(m\asymp R_0\); this follows by summing actual gap divisors. At fixed nonzero \(d,p,m\), the line-free inner parabolic profile is \(O_\eta(M^\eta n)\) by the [fixed-level conic theorem](matched-parabola-variable-defect-directions.md), including the \(q\) labels from the actual nonzero top gap. The exact outer profile is \(O_\eta(M^\eta W_m)\) by fixed nonzero binary-difference completion. At depth at least ten the common exact \(d\) is a nonzero multiple of \(p^{10}m\), with \(|d|\ll M^3\). Summing over \(O(PR_0)\) labels and actual levels gives the mixed upper
\[
                  \ll M^\eta\,\frac{n^9}{P^9 R_0}\qquad (M\asymp n^2).
\]
At \(P=n^{1/2+\delta/8}\) this is below the forced \(T/(P R_0^2)\) for \(T\ge n^{5+\delta}\), throughout the strict balanced range, up to the usual subpower factors. Thus \(h\ge5\) in (1) is removable by an actual argument. The same bound with fixed \(m\) has \(R_0=1\) up to constants. No such mean bound is claimed for \(h\le4\).

An additional, weaker independent interval restriction is available. If \(\rho=a/b\) in primitive signed integers, \(p\nmid ab\), then the true constant \(a^2u+b^2v=p a^2\phi\) at any actual tuple is nonzero; clearing half denominators it is divisible by \(p^{h+1}\). Hence \(\max(|a|,|b|)\gg p^{(h+1)/2} M^{-1/2}\). The actual lane's integer-valued quadratic leading terms are a common multiple of \(a,b\) with the multiplier at least \(1/2\) in magnitude. Completing squares then gives total parameter interval length
\[
                  O\!\left(1+M^{3/4}/p^{(h+1)/4}\right)
\]
on a bounded number of intervals for that lane. This is an archimedean consequence but does not close the earlier depths.

## 3. The independent-linear unit-score residue case genuinely lifts locally

Take \(p\)-units \(\rho,\phi,A\) with the same residue restriction on \(\rho\). In (2), solve the first equation for \(C\) as a linear polynomial in \(B\) over \(\mathbb Z_p\). The next equation is then a polynomial in \(B\) congruent, after moving the right side over, to \(\phi^3 A B/16\bmod p\). Hensel gives a unique exact \(p\)-adic \(B\equiv0\bmod p\), and then \(C\). The last equation defines a unit \(D\). Thus these \(p\)-adic polynomials do satisfy the exact fixed-score identity, with scalar depth one and **independent** divided gap linear forms. For large \(p\), unit distinct row values occur away from the finitely many residues where \(S,W,S-W\) vanish. This is only a local \(p\)-adic lift, not a construction of rational conics or large exact pointwise integer fibers. It explains why carrying the same automatic test to deeper \(p\)-digits alone, without an additional rational or actual endpoint argument, does not force higher level depth.

[Exact regression](../experiments/automatic_p_matched_parabola_depth_checks.py) verifies the coefficient equations and checks both Hensel branches at h=2, plus representative other depths.
