# Two superlinear mutually splitting projective banks do not supply affine forecasts by themselves

**Unrestricted E8 OPEN.** On a true complete Cartesian board of original four-root rows at one exact common nonzero cubic level, impose a superlinear prime of exact odd valuation in each of the two projective banks, simultaneously on *every* original eight-root edge. Each prime is a square unit for the other bank, and all eight slots can be taken genuinely private, with separate signed raw/score values modulo each prime. Still every adaptive exact affine test of the two relative diagonals sees at most two targets per source; a positive fraction needs a linear-size menu even with the two prime names given. The board has only \(\asymp n^2\) marked edges, so it is a scope obstruction, not a counterexample under scalar excess.

Use the actual nonpure family in [the affine-plane counterexample](https://github.com/Su-long-ai/math/blob/d5bd70aba32fc1afc0c3a53fb9ea58fa2098e084/notes/support-physical-affine-plane-counterexample.md):
\[
 f(X)=X^3-2730X,\quad F_m=(m,9m,10m+36,12m+25),\quad
 C_m=\begin{pmatrix}-8m&11-2m\\91+2002m+364m^2&-2730+91m^2\end{pmatrix}.
\]
It has literal determinant \(s=-1001\). All used parameters grow, so the old ordinary resonance is avoided. The comparison is between the two quartics and projection of [the actual projective splitting theorem](https://github.com/Su-long-ai/math/blob/ed35c1e97304cbb410daf018cd0a7659669d8bea/notes/original-projective-action-and-mutual-splitting-banks.md), and the affine forecasts paid by [the exact fifth-power receiver](https://github.com/Su-long-ai/math/blob/f18975f59bd476ffde6671ca38cc01c9c6d0b6cb/notes/support-adaptive-affine-diagonal-fifth-power.md).

## 1. The two physical CRT branches

Take the fixed primitive input \(e_1\) and a reference source residue \(m_0=200\). Put \((r,t)^t=\operatorname{adj}(C_m)C_u e_1\); for valuation use its primitive integer representative up to sign. For \(m=m_0\), the numerator of \(r/t=9\) and that of \(r/t=17/9\) are nonzero constant multiples of
\[
 P_1(u)=59156u^2-11831274u+14789,\qquad
 P_2(u)=11164u^2-2232814u+2791 .
\]
Their discriminants are respectively \(139975545030740\) and \(4985333723700\), positive nonsquares. This can be checked by expansion or by the exact factors \(4\cdot 5\cdot349\cdot3407\cdot5886059\) and \(900\cdot11\cdot4937\cdot101999\). Therefore each polynomial is irreducible over \(\mathbb Q\), and has two distinct roots modulo every sufficiently large prime in a fixed progression \(1\bmod Q_0\): take \(Q_0\) a multiple of four times both discriminants, and use quadratic reciprocity. Exclude finitely many fixed bad primes throughout, in particular the leading coefficients, \(s\), the quartic denominators and the fixed bad primes of their distinct factors.

At a root of \(P_1\), or of \(P_2\), all eight raw and all eight score slots are nonzero and pairwise distinct up to sign, and \(f'\) at each raw slot is nonzero, outside finitely many fixed primes. This is not a genericity assumption. For the slots
\[
 (200,1800,2036,2425;\,u,9u,10u+36,12u+25)
\]
reduce each individual raw slot, score and derivative, and each signed pair difference of the raw or score slots, modulo \(P_i\). If \(P_i=au^2+bu+c\), the numerator of the remainder of \(d_0+d_1u+d_2u^2+d_3u^3\) has coefficients
\[
  (a^2d_0-acd_2+bcd_3,\ a^2d_1-abd_2+(b^2-ac)d_3).
\]
For each of the two polynomials all 136 pairs are nonzero (see the exact regression below). Irreducibility therefore gives a nonzero resultant for each test, whose prime divisors we exclude. This proves the individual octuple privacy, not global bank-wide injectivity.

Fix \(0<\delta<\gamma<1\). For a large integer \(K\), choose different good primes \(p,q\asymp K^{1+\gamma}\) from that fixed progression by the [prime number theorem in arithmetic progressions](https://books.google.com/books/about/Recherches_analytiques_sur_la_th%C3%A9orie_d.html?id=7e0GAAAAYAAJ) (fixed modulus). Use a root of \(P_1\) mod \(p\), a root of \(P_2\) mod \(q\), and combine by CRT to define \(u_0\bmod R\), \(R=pq\). Take \(\lfloor K/4\rfloor\) sources \(m=(K+i)R+200\) and initially \(K\) targets \(u=(100K+j)R+u_0\). All source roots are smaller than all target roots, and within each row its roots are positive and distinct. Their physical union has \(n\asymp K\) and height \(M\ll K^{3+2\gamma}\). Its selected edges are genuine exact scalar collisions; no residue-to-integer lifting is assumed.

For any fixed source \(m\) all candidate targets already hit the two prescribed projective roots. For the exact first valuation, the numerator of the relevant contact as a polynomial in \(u\) has nonzero derivative mod \(p\), respectively mod \(q\), since \(m\equiv200\) and the chosen roots are simple. As \(j\) varies its quotient by \(p\), respectively \(q\), varies affinely with **unit** slope in that prime field (the step \(R/p=q\), respectively \(R/q=p\)). Because \(p,q>K\), at most one target per source can raise each valuation above one. Remove from the target list the union of these exceptions over all sources. At most \(2\lfloor K/4\rfloor\) targets are removed, giving a genuinely complete remaining product of two shores of size \(\asymp K\).

Neither primitive projective cancellation nor an extra quartic factor affects either marked valuation: the entire relative matrix has determinant \(s^2\) prime to \(p,q\); the output vector is nonzero; both its coordinates are units at the given nonzero finite root; and the four factors are pairwise distinct mod these good primes. Thus for every marked edge
\[
 \nu_p\mathcal A=1,\quad \nu_q\mathcal B=1,\qquad
 \mathcal A=-G_{40/9}(r,t),\ \mathcal B=G_{104/153}(r,t).
\]
Their exact square-sum \(\mathcal A+\mathcal B=(448rt/51)^2\) proves the opposite unit is a square at each marked prime. In particular the two distinct exact odd-valuation factors are individually \(>n^{1+\delta}\) for all large \(K\), even if there are no other factors. The primes are outside any predetermined finite exceptional set. A universally source-adaptive early-prime exclusion may of course delete them (e.g. read their support from \(m-200\)); no assertion is made about surviving such an exclusion on a small selected board.

## 2. The exact diagonal points are a genuine parabola

At fixed source \(m\) write \((d_1,d_2)\) for the two literal diagonals of \(\operatorname{adj}(C_m)C_u\). As \(u\) varies they have the form \(b_0+b_1u+b_2u^2\) in \(\mathbb Q^2\), with vector coefficients
\[
 b_1=(-182+4004m-728m^2,\ 182+4004m+728m^2),\qquad
 b_2=(-4004+728m,\ -728m).
\]
The determinant of \(b_1,b_2\) is a nonzero polynomial in \(m\) (its constant term is \(728728\)); discard its at most two zeros. Thus for every actual source used, any affine linear test \(c\,d_1+e\,d_2=\alpha\) with \((c,e)\ne(0,0)\) gives a nonconstant polynomial in \(u\) of degree at most two, even with complex coefficients. It meets at most two targets. A menu of \(J\) per source captures at most \(O(Jn)\) edges, against the marked \(\asymp n^2\). In particular fixing the actual prime names and branch roots does not supply an affine test on this true stock.

**Scope.** This refutes the implication from two bare native projective contacts, even each superlinear and with exact odd valuation and eight-root privacy, to a short exact affine forecast. It does not refute an argument using additional hereditary scalar excess, independent genuinely dispersed prime names, or the stronger adaptive-prime exclusion. The physical example gives a single low-degree parabola per source, not a demonstration that arbitrary nonlinear forecasts are insufficient.

[Exact integer regression](https://github.com/Su-long-ai/math/blob/3cf292b610b8c5cf9a07ef2151a4a735afd63075/experiments/projective-splitting-banks-affine-obstruction.js): 272 symbolic remainder checks, 12 independent choices of physical prime pairs, 1,710 actual private crossed edges, 3 exceptional extra-digit edges cut ahead of the final Cartesian product, and 141,306 genuine noncollinear triples.
