# Two unshifted displaced power observations: exact names off score diagonal, no bucket amplification

**Scope.** The new [bare-prime bucket](https://github.com/Su-long-ai/math/blob/eeaf70ef04c34c6d00fddbdc2a16a1d99d1f0426/notes/original-bare-prime-power-bucket.md) gives multiple true prime names on a full-exponent original product for one unshifted power test. Here its natural exchange/reversal companion **does** name the prime from the complete first unre-cut row, off the true residue-score diagonal, at subpower multiplicity. But it cannot inherit the single-observation power-bucket amplification: the two tests together are generically injective in the one true score at fixed displacement. This makes precise why a two-test terminal and a one-test positive lower cannot simply be joined. A general polynomial-tag lemma isolates the only possible source-known vertical branch in this particular mechanism. No unconditional global fifth-power payment follows.

## 1. True two-tag compatibility and the complete field geometry

On the genuine fixed-\(D\) recut product of the bare-prime paper, let the two genuine upper scores be \(g,h\); their companions \(g-D,h-D\) are real chords. The actual exchange/reversal that preserves \(D\) replaces each score \(z\) by \(D-z\). Let
\[
 P_1(D,z)=(1+Dz^2)^k,\qquad
 P_2(D,z)=(1+D(D-z)^2)^k .
\]
We ask for both equalities \(P_1(D,g)=P_1(D,h)\), \(P_2(D,g)=P_2(D,h)\) modulo the **same** prime, keeping both actual unshifted power words. This is no new artificial shift; it is the score of the genuinely exchanged and reversed row. Work in characteristic zero or at primes not dividing \(2k\), with \(D\ne0\) in the field.

The joint polynomial map in one variable is birational onto its image. Indeed if the generated function field were a proper subfield of \(\overline{\mathbb K}(z)\), polynomial Lüroth would give a common nonlinear polynomial right component \(b(z)\) for \(P_1,P_2\). To see the polynomial version, the place below the unique pole \(\infty\) of a nonconstant polynomial in the subfield has no other place over it in \(\overline{\mathbb K}(z)\). Choose a rational generator with its only pole there; its pullback \(b\) is polynomial. Each \(P_i\) is then a polynomial in \(b\), since a finite pole would lift to a finite pole. But the centroid of a polynomial composition \(W(b)\) with nonlinear \(b\) is the centroid of \(b\): writing the centroid as minus the next coefficient divided by degree times leading coefficient, lower powers of \(b\) cannot enter that next coefficient. This works whenever the degree is a unit in the field. Here \(P_1,P_2\) have respective centroids \(0,D\), a contradiction.

Thus after removing the diagonal \(g=h\), the two plane equations have no common curve. A vertical or horizontal curve cannot occur because \(P_1\) is nonconstant; any other common component would contradict birationality on a dense open subset. Bézout applied to the divided differences gives at most \((2k-1)^2\) ordered off-diagonal geometrical coincidences. For each large prime and fixed nonzero residue \(D\), the joint map induces only this bounded number of extra coincidences on the complete score field, not the \(\gcd(k,q-1)\,q\) scale of one large power bucket. In particular a Cauchy count from its at most \(q\) bins is already matched by the raw **score equality modulo \(q\)**. It does not force any of the off-diagonal cases. We do not assert that arbitrary genuine sparse rosters distribute their weights uniformly over these field scores; concentrated exceptional coincidences would be real extra input.

## 2. A genuine known-row resultant names all off-diagonal primes

Return to two **unre-cut** original rows as in the bare-prime paper. Expose the complete first row \(E\), with real first chord score \(a\) and its old exact level \(t\), and write \(T=t-a\). If \(x\) is the first score of the unknown original second row, then in the positive orientation
\[
       D=a-x,\qquad g=a,\qquad h=t-x=D+T.
\]
If the sign normalization reverses the entire pair, use that corresponding known original shore. Inserting this genuine typing, the simultaneous tests are
\[
\begin{split}
 (1+Da^2)^k-(1+D(D+T)^2)^k&=0,\\
 (1+D(D-a)^2)^k-(1+DT^2)^k&=0.
\end{split}
\]
Both differences have the literal factors \(D(D+T-a)\). The first is the entirely vacuous \(D=0\) residue; the second is \(g=h\) modulo the prime, a one-score condition that does **not** name the prime from \(E\). Divide both algebraically, obtaining \(U_k(D;a,T),V_k(D;a,T)\in\mathbb Z[D,a,T]\) of degree \(3k-2\) in \(D\) and leading coefficients \(-1,1\). Their resultant
\[
                   \mathcal J_k(a,T)=\operatorname{Res}_D(U_k,V_k)
\]
is a nonzero fixed-degree integer polynomial. To verify nonvanishing, on generic parameters \(a,T\) neither \(D=0\) nor \(D=a-T\) is a common root of the divided polynomials: at \(D=0\) both have value \(-k(a+T)\); at \(D=a-T\) their values are \(-2ak(1+Da^2)^{k-1}\) and \(-2Tk(1+DT^2)^{k-1}\). Away from these two values use the proved birationality: at each nonzero fixed \(D\) only boundedly many \((g,h)\) are off-diagonal common solutions. Their locus has dimension at most one in \((D,g,h)\), and the genuine linear coordinate change \((D,g,h)\leftrightarrow(D,a,T)\) carries its image to at most a curve in \((a,T)\). Thus there is no generic common root.

At an actual joint hit with \(q\nmid D(D+T-a)\) the quotient equations hold, so \(q\mid\mathcal J_k(a,T)\), computed **before seeing any root of the second row**. If \(\mathcal J_k(a,T)\ne0\), this names its primes within any fixed-power bank up to \(O_{k}(1)\) choices by height. The complete first rows for which \(\mathcal J_k(a,T)=0\) cost \(Ln^2\), \(L=M^{o(1)}\), globally: for each of \(O(n^2)\) actual values \(a\), the fixed-degree equation gives \(O_k(1)\) values \(T\), except for \(O_k(1)\) vertical \(a\)'s for which the \(O(n^2)\) possible actual values of \(T\) still suffice. Each of the two exact nonzero ordered chord scores has a divisor-many lift. These exceptional first rows can account for at most \(Ln^4\) original pairs, since for each of them the true old exact level has at most \(Ln^2\) full rows. This is a **global** exception charge independent of the q counting.

Consequently a positive stock with sufficiently many *nontrivial simultaneous* joint marks of product \(>8M\) would now be paid by the original one-known-head CRT receiver of the bare bucket paper (or by its residue bound on the first unknown chord score). The necessary joint stock is not known: §1 explains precisely why feeding the one-test Cauchy gain into this prime names list is invalid.

## 3. General vertical-branch obstruction for polynomial unary tags

Let \(P_i(D,z)\) be any fixed finite list of polynomial unary tags, with at least one nonconstant in \(z\), over an algebraically closed characteristic-zero field. Here a **vertical collision branch** means a two-dimensional irreducible family of joint equations
\[
                       P_i(D,g)=P_i(D,D+c)\quad\text{for all }i
\]
whose projection to the known unre-cut parameters \((g,t=g+c)\) is a curve, with \(D\) varying freely on the generic fibre. These are the only maximal-dimensional branches of the geometric polynomial collision correspondence that could name \(q\) directly from a polynomial equation in the two known first-row scores. We do not call an isolated specialization of the unknown score a vertical family.

There is at most **one** such branch, of the form \(c=\lambda g+\mu\) with \(\lambda\ne1\) a root of unity. In particular there cannot be a collection of vertical branches that separately retains a large generic folding factor.

To prove it, compare the two polynomial coefficient-vector maps
\[
 \mathbf R(g)=\bigl[\operatorname{coeff}_D P_i(D,g)\bigr]_i,\qquad
 \mathbf S(c)=\bigl[\operatorname{coeff}_D P_i(D,D+c)\bigr]_i .
\]
They are both nonconstant. On any vertical collision branch the maps agree identically in \(D\) and their two image curves coincide; a component with both coordinates constant has dimension at most one after adding \(D\), and one coordinate alone constant cannot give such a vertical branch. Normalize the common image curve. As in the polynomial Lüroth argument, choose a rational parameter with sole pole at the place below the \(\infty\) in either polynomial parametrization. The same place works for both, since a common nonconstant coordinate function has only this pole. Hence the vector factors as a polynomial \(\mathbf V\) of the normalized parameter, and there are two nonconstant polynomials \(r,s\) giving \(\mathbf R(g)=\mathbf V(r(g))\), \(\mathbf S(c)=\mathbf V(s(c))\). In particular, for each \(i\),
\[
                       P_i(D,z)=W_i(D,r(z))=W_i(D,s(z-D))
\]
with the **same** polynomial \(W_i\) formed from the coefficient vector. For a nonconstant \(W_i\) in its parameter, comparing degrees in \(z\) gives \(\deg r=\deg s\). If their common degree exceeded one, the first decomposition would give the fixed centroid of \(r\) while the second would give \(D\) plus the fixed centroid of \(s\), impossible over the rational function field in \(D\). They must both be affine. Thus the collision of their normalized parameters is the single relation \(c=\lambda g+\mu\); comparing the top \(z\) power in \(P_i(D,z)=P_i(D,D+\lambda z+\mu)\) makes \(\lambda\) a root of unity, and \(\lambda=1\) would give a nonzero translation period \(D+\mu\) of a polynomial in characteristic zero. This is the claimed restriction.

This theorem is deliberately about **fixed polynomial tags** and vertical naming from the complete first row, not arbitrary rational tests, substitution of native prime or mode-dependent functions, or every potential entropy argument. In particular the single score bucket can retain multiple nonvertical algebraic branches (and so many residues), but those branches are not q receipts eliminating the unknown score.

[Exact regression](../experiments/check_support_bare_two_tag_name_vs_boost.js) uses genuine original roots \((2,3,5,10;1,4,17,18)\): old \(t=856\), recut \(D=44\), \(a=-19,\ h=919\), \(k=30\). Of five known true single-test marks \(31,61,241,32401,227581\), only \(31,61\) pass the genuine exchange/reversal companion, both off the score diagonal. The divided resultant at this honest known row is nonzero modulo 101,103,109,113, so those names really occur as divisors of a nonzero exact known-row receipt. At complete score field size \(1531\), one tag gives 45,930 ordered unequal coincidences, versus 936 jointly; this is a regression on the field mechanism, not a counting claim for integer rosters.
