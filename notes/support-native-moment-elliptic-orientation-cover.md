# A finite exact orientation cover preserves the live mass of the small-prime voltage lower

**Proved:** for generic actual source records in the genuine small-prime moment tag, one of sixteen orderings of the source and target's two upper and two lower roots makes the complete original directed and recut quotient charts live at that small prime. The generic restriction is imposed per actual record *before* co-binning and costs the original fifth-scale exceptional budget. Thus the local live-mass qualification in [the rooted elliptic double-centered lower](support-native-moment-elliptic-voltage.md) can be removed by a constant-loss selection of orientation, still with the original \(p,q\) marks and unmodified weights. No comparison between this small-prime action and one at the original large primes is asserted.

## 1. Keep the true score tags and the true kernel

Use the curve \((X^2-D)(Y^2-D)=K\), \(D=L^2/4,\ L\ne0,\ K(K-D^2)\ne0\), from the moment slice in the linked note. The four orderings of one record are the independent exchanges of its upper pair and lower pair. They are honest permutations of actual roots; the unordered upper and lower scores are unchanged, as are \(t,J,L,U,K\). On the residue curve they send \((X,Y)\) to \((X,Y),(Y,X),(-Y,-X),(-X,-Y)\). For the re-paired operator **pull back** the original coefficient of each physical record; do not recalculate its old reciprocal row denominator from the new chord ordering. The existing \(p\mid t,\ q\mid h\) are unchanged but no live condition from a different order is presumed.

Prescreen each old record at \(r\) for its four roots and four scores being distinct. These are single-record polynomial exclusions. For one forward port from \((x,y)\) to \((A,V)\), set \(j=x-y,\ j'=A-V,\ G=P(x)-P(y),\ G'=P(A)-P(V)\), and \(\mathscr R(Z,W)=(P(Z)-P(W))/(Z-W)\) as a polynomial. The eight remaining factors to test are
\[
\begin{gathered}
 A-x,\quad V-y,\quad P(A)-P(x),\quad P(V)-P(y),\quad
 j-j',\quad G-G',\\
 \alpha_0 = j^2\mathscr R(A,V)-G j',\qquad
 \beta_0 =(A-x)\mathscr R(V,y)-(V-y)\mathscr R(A,x).
\end{gathered}
\]
On their simultaneous nonzero locus the unchanged port quotient and its crossed version are both live: the other own-chord factors are units by the pre-screen, and the true reciprocal crossing identity swaps the normalized two secant brackets. Reversing a port multiplies only by an existing unit gauge. Take the product of these eight factors over both forward ports; call it \(f_i\) for the \(i\)-th simultaneous source/target orientation. The sixteen choices test the ordinary literal and recut charts, without overlooking the \(G_2/D_2\) and \(V_f/U_f\) unit factors.

## 2. Degree bound that makes the finite-field certificate valid

For the original target ordering, put \(d=L/2\). A root reconstruction written using \(Y\) as the second coordinate is
\[
 y=A_0+(X-d)(Y-d)/L,\qquad
 x=y+X+d,\quad u=y+Y+d,\quad v=y+X+Y,
 \qquad A_0=U/(2L)-L/2.
\]
At \(X=\infty,Y=+d\) only the upper root of the first forward port has a simple pole; at \(X=\infty,Y=-d\) only the lower one does. At \(Y=\infty,X=+d\) both roots of that port are bounded, and at \(Y=\infty,X=-d\) both have a simple pole with the same leading coefficient, but differ by \(O(Y^{-2})\). These orders follow directly from \((X^2-D)(Y^2-D)=K\). Thus, at each of the two \(X\)-infinities and the \(Y\)-infinity with \(X=-d\), the total pole-order bound of the product of the eight factors of the first forward port is \(12\). At the fourth boundary it is zero:
- The two root differences contribute order \(1\) in total at either \(X\)-infinity and order \(2\) at the active \(Y\)-infinity (each individual factor has total degree \(2\) in its pole divisor).
- The two score differences contribute respectively \(3\) or \(6\); the target gap difference \(j-j'\) and score gap difference \(G-G'\) contribute \(1,3\) at each \(X\)-infinity, but zero at both \(Y\)-infinities. In the active \(Y\)-case, \(P(A)-P(V)\) is bounded because \(A-V=O(Y^{-2})\).
- Each of \(\alpha_0,\beta_0\) has pole order at most two at the three active boundary points. For \(\beta_0\), when both target roots have a pole its cubic leading terms cancel because those roots have the same leading coefficient. The other active points have just one target root pole. No other denominator can occur.
These bounds total \(12\) at each active point, i.e. total pole degree at most \(36\) for one forward port. The second port is obtained by the simultaneous upper/lower exchange; its active \(Y\)-infinity is the other one, and the two \(X\)-infinities are the same. Thus \(f_i\) has total pole degree at most \(72\) for every orientation. If the target ordering exchanges \(X,Y\), the locations of the bounds exchange as well. In particular, over the finite \(X\)-coordinates \(X=\pm d\) the combined pole bound \(m_i\) is \(24\) without an \(X,Y\) exchange and \(48\) with one.

Take the field norm to the \(X\)-line, and multiply it by a monic factor \((X-d)^{m_{i,+}}(X+d)^{m_{i,-}}\) clearing the just-stated two individual finite pole bounds. The finite pole bounds of the norm are the orders on \(E\) at those points: the \(X\)-projection is of degree two with \(Y=\infty\) ramified over each \(X=\pm d\). This gives a polynomial \(N_i(X)\) of degree at most 72, in rational expressions in the source coordinates and cubic coefficients. There are no other finite poles in the norm. At any genuine affine chart point \(X\ne\pm d\), if mask \(f_i\) vanishes, then \(N_i(X)=0\); the converse is not needed, since the norm also sees the conjugate \(Y\).

## 3. Exact certificate and specializing to every fixed cubic

The [finite certificate](../experiments/check_support_native_moment_orientation_norm_cover.js) uses the pure-cubic source \((1,2,4,7)\) over \(\mathbf F_{101}\). It computes these polynomial norms in the quadratic algebra \(Y^2=(D(X^2-D)+K)/(X^2-D)\). After removing the two boundary factors in the norm numerator, **all sixteen** computed degrees are exactly 72, with the individual factor degrees \(2,2,6,6,2,6,6,6\) in each port for the first orientation. By the pole calculation, degree 72 counts all zeros of that \(f_i\) in the affine curve with multiplicity: the total pole degree is at most 72, so necessarily the pole bounds at every boundary are met and there are no overlooked boundary zeros at this witness. Thus the stripped norm numerators at the witness are exactly the normalized \(N_i\)'s, not a specialization with undetected roots escaping to a boundary.

In this witness \(N_0\) and \(\sum_i N_i\) have gcd 1, both degree 72, with leading coefficients 8 and 98. To obtain a certificate uniform under root scaling, set
\[
 N_i^*=L^{48-m_i}N_i,\qquad
 C_X=\sum_i\gamma_i N_i^*,\quad
 \gamma_i=\begin{cases}80,&m_i=24,\\1,&m_i=48.\end{cases}
\]
At the witness \(L=-8\), so \(80L^{24}=1\bmod101\), and \(C_X\) is exactly the certified sum. The resultant \(\mathrm{Res}_X(N_0,C_X)\), after bounded denominators are cleared, is therefore a nonzero polynomial source test. For any **fixed** cubic with \(a\ne0\) it remains a nonzero polynomial in the actual four source roots. To check the specialization carefully, under common root scaling by \(\lambda\) and \(X=\lambda Z\), each mask is homogeneous of order 38 if simultaneously replacing the polynomial by \(aZ^3+(b/\lambda)Z^2+(c/\lambda^2)Z\) (the score constant cancels). The norm doubles that degree, and the boundary factor contributes \(\lambda^{m_i}\); \(N_i^*\) all have the same total prefactor \(\lambda^{124}\). After dropping these nonzero factors and taking the pure leading terms, the witnessed resultant survives for any leading coefficient \(a\ne0\) (a further common nonzero score scaling multiplies the masks by scalars only). Thus a genericity result in drifting cubic coefficients is not being substituted for a source test for the given fixed cubic.

Now fix any source/prime satisfying the tested nonvanishing and the earlier unit clauses. If an individually preclean actual affine target failed all sixteen orientations, all \(f_i\) and hence all \(N_i\) would vanish there. In particular \(N_0=C_X=0\), contradicting the resultant. This is a cover over the algebraic closure, not merely a scan of the rational points of one finite field. It includes the case when the two records have the same entire unordered residue pairs; no resampling of roots is needed.

## 4. Original positive mass survives

The resultant and all auxiliary leading denominators are bounded-degree, polynomial-height tests after denominators are cleared. Their exact-zero sources are \(O(n^3)\); with their old \(t\ne0\), at most \(n^{2+o(1)}\) actual partners and divisor-many original \(p,q\) marks, they cost only the original absolute fifth scale. For a remaining old record, the nonzero actual test values have only \(O(\log M/\log r)\) bad primes of size comparable to \(r\). Moreover the degree-seven hypotheses for all four possible source orderings are a finite single-record menu (each is a permutation of the nonzero polynomial tests in the elliptic note). They can all be prescreened on original positive pairs before the moment tags. With \(r\) polylogarithmic as there, typical source deletions have small average relative cost there, and the subsequent two moment tags cost only subpower.

After this prescreen and co-binning, sum the *positive* weight over the sixteen eligible physical orientations. Every remaining true pair is in at least one. Choose one fixed orientation pair with at least one sixteenth of the total (globally, or within a stated physical group); retain all that pattern's actual live pairs. This argument does not require independently choosing a phase for each pair. It supplies the live lower of the elliptic note with constant orientation loss. For instance writing \(S\) for the positive weight after tags and \(L_i\) for the selected live partner weight at row \(i\), the actual double-centered deterministic action is bounded below by a constant times
\[
 r^{-1}\sum_i b_iL_i^2
 \ \ge\ \frac{S^2}{256r\sum_i b_i}
\]
when the sum uses the same original mass and fixed patterns. This uses \(\sum_i b_i L_i\ge S/16\) and ordinary weighted Cauchy–Schwarz. There is no free upper on this signed action merely from another signed estimate at \(p\) or \(q\), and no assertion that arbitrary re-pairing preserves the **old** original-prime phases; the ordered small-prime operator and its pulled-back coefficients have been identified explicitly.

**Remaining:** match a spectral upper to exactly this positive-to-signed action, on the original weights and the new \(r\)-labels, without reintroducing the coherent principal old-prime mode or paying for an independent average that the scalar source did not supply.
