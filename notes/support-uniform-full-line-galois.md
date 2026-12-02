# Uniform full line Galois above true cubic scores and marked-prime sections

Work with polynomial-height integers \(\kappa\ne0,k\), \(f(T)=T^3+\kappa T\), \(h(z)=f(z)+k\), \(C=4\kappa^3+27k^2\), and \(C_2=4\kappa^3+3k^2\). The non-pure pencil is \(f(X)+f(Y)=h(z)\). From [the Picard and section calculation](support-nonpure-cubic-pencil-sections.md), its two cubic root sets have polynomials \(h\) and \(G(B)=B(B+6)^2-C/\kappa^3\). Put
\[
g(x)=-\kappa^3G(-x/\kappa)=x^3-12\kappa x^2+36\kappa^2 x+C.
\]
This is exactly Uppal's second cubic [Props. 5.10–5.11](https://link.springer.com/article/10.1007/s00229-023-01498-z) with \(a=\kappa,3b-n=-k\). Uppal's [Lemmas 5.17–5.18 and §6.2](https://link.springer.com/article/10.1007/s00229-023-01498-z) give a full-group criterion and fixed-coefficient finiteness; the argument below supplies a **uniform subpower arithmetic cutoff in drifting \(\kappa\)**, on the actual rows. It is not a global signed-dispersion estimate.

## 1. Uniform subpower cost of \(G\) reducible

If \(G\) is reducible, the monic \(g\in\mathbb Z[x]\) has an integer root \(x\). Translate and scale:
\[
 U=-3(x-4\kappa),\qquad V=27k,\qquad
 V^2=U^3-108\kappa^2 U-540\kappa^3.
\]
The number of such integer pairs \((U,V)\) is \(O_\eta(M^\eta)\), uniformly for \(|\kappa|\le M^{O(1)}\). Here are details that do not require minimality of this possibly very imprimitive twist.

Let \(e_i\) be the three distinct integral roots of \(T^3-108T-540\), and let \(K\) be their fixed splitting field. Put in \(S\) all archimedean places and the finite places of \(K\) above the prime factors of \(\kappa\) and the fixed polynomial discriminant. For \(V\ne0\), the three \(U-\kappa e_i\) are nonzero and integral. Outside \(S\) their differences are units and at most one factor has positive valuation; their product is the rational square \(V^2\). All those finite valuations are consequently even.

There are \(\exp(O_K(1+\omega(\kappa)))\) square class triples for the factors. Indeed, in \(K^\times/K^{\times2}\) the square classes even at every finite prime map into the fixed \(2\)-torsion of the ideal class group by taking half the principal divisor, with kernel units modulo squares. Allowing the specified \(O_K(1+\omega(\kappa))\) finite primes adds at most one valuation parity per prime. Fix a triple and adjoin the square roots of three representative classes to \(K\), giving one field \(L\) with \([L:K]\le8\). For each pair \((U,V)\) of this triple there are \(s_i\in L\) with \(s_i^2=U-\kappa e_i\) and all \(s_i\) integral away from \(S_L\) (the places above \(S\)). Both \(s_i-s_j,s_i+s_j\) are \(S_L\)-units: they are individually integral there, and their product \(\delta_{ij}=\kappa(e_j-e_i)\) is an \(S_L\)-unit and nonzero.

Then
\[
 \lambda=\frac{s_1-s_2}{s_1-s_3},\qquad
 1-\lambda=\frac{s_2-s_3}{s_1-s_3}
\]
are nonzero \(S_L\)-units. The group of pairs of such units has rank \(2(|S_L|-1)\) by Dirichlet, with \(|S_L|\le 8|S|\). Apply [Beukers–Schlickewei Theorem 1.1](https://matwbn.icm.edu.pl/ksiazki/aa/aa78/aa7826.pdf), whose exponential bound in this rank does not depend on the discriminant of \(L\). Each \(\lambda\) determines \(U\): writing \(m=s_1-s_3\), the relations on sums and differences give
\[
       m^2=\frac{\delta_{12}-\lambda\delta_{13}}{\lambda(1-\lambda)},
       \qquad s_1^2=\frac{(\delta_{13}+m^2)^2}{4m^2},
       \qquad U=s_1^2+\kappa e_1.
\]
The exceptional \(V=0\) contributes only a bounded number. Thus the total is \(\exp(O(1+\omega(\kappa)))\), subpower with the stated height bound. In particular \(G\)-reducible scores \(k\) are subpower-many. This proof uses neither a fixed squarefree twist parameter nor an average rank theorem.

## 2. Any prescribed quadratic square class has subpower cost

The two discriminant classes and their product are represented by
\[
        \Delta_h=-C,\qquad
        \Delta_g=-3CC_2,\qquad
        \Delta_h\Delta_g\equiv 3C_2
                      \pmod{\mathbb Q^{\times2}}.
\]
(The actual discriminant of \(g\) is \(-3^5 C C_2\).) For any prescribed signed nonzero squarefree \(D\) of polynomial height, the number of polynomial-height \(k\) giving nonzero class \(D\) for any one of these three values is \(O_\eta(M^\eta)\), uniformly also in \(D\).

Indeed if the selected integer representative is in class \(D\), it is \(D y^2\) for some integer \(y\). To see integrality, write a rational square factor in lowest terms; its squared denominator divides the squarefree integer \(D\). In the three cases respectively the exact equations are
\[
\begin{array}{rcl}
(9k)^2+3D y^2&=&-12\kappa^3,\\
(27k^2+20\kappa^3)^2+3D y^2&=&256\kappa^6,\\
(3k)^2-D y^2&=&-12\kappa^3 .
\end{array}
\]
The middle identity uses \((27k^2+20\kappa^3)^2-9 C C_2=256\kappa^6\). These are fixed nonzero norm equations \(A^2-d B^2=N\), with \(A,B,d,N\) of polynomial height. If \(d\) is a square, factor the difference, applying the divisor bound. Otherwise regard \(A+B\sqrt d\) as an algebraic integer in the quadratic field; its principal ideal is one of at most \(\tau(|N|)^2\) ideals of norm \(|N|\), by the prime factorization of ideals. Among elements generating the same ideal, the unit ratio is in a logarithmic height interval of length \(O(\log M)\) at the real embedding: both embeddings are of polynomial height and their product is the fixed nonzero integer \(N\). For any real quadratic field, the minimal positive logarithm of a unit's absolute value is bounded below by \(\log((1+\sqrt5)/2)\), from its integer trace and norm \(\pm1\). Imaginary quadratic fields have at most six units. Thus the count is uniformly subpower in the varying field too. Each resulting \(A\) recovers at most two \(k\)'s. Taking \(D=1,-3\) simultaneously pays all six ordinary or cyclotomic square-class degenerations.

## 3. True same-scalar rows, adaptive disjointness, and honest prime scope

Use a balanced signed nonzero scalar row
\[
 u=f(a)+f(b)-f(c)-f(d)\ne0,\qquad
 k=f(a)+f(b)-f(c)=u+f(d).
\]
If \(h\) is reducible, \(k=f(t)\) for an integer \(t\); \(f(t)-f(d)=u\ne0\) leaves divisor-many \(t,d\), even if \(t\) is not an actual root. For each, choose one positive slot among the remaining actual triple, then complete by its last opposite-sign pair; a nonzero difference uses integer divisors, and the off-diagonal zero difference the definite Eisenstein norm. This is \(O_\eta(nM^\eta)\) including height uniformity. A fixed \(k\) also gives that bound: first \(f(d)=k-u\) determines at most three actual \(d\)'s; for each choose one positive slot and apply the same binary completion. The finitely many singular scores \(CC_2=0\), the \(G\)-reducible scores, and the square-class exceptions therefore cost \(O_\eta(nM^\eta)\) on the genuine layer, without populating a fictitious interval of scores. Repeated physical roots or \(u=0\) are the separately handled original scalar strata. With up to \(n^4\) first rows, all these mixed cuts cost \(O_\eta(n^5M^\eta)\).

For the remaining rows both \(h,g\) have group \(S_3\), by irreducibility and nonsquare discriminants. Their splitting fields are disjoint: a nontrivial common Galois quotient of \(S_3\) must contain its unique quadratic quotient; equality of the quadratic fields was excluded by the nonsquare product. The three \(-3\)-class exclusions ensure \(\mathbb Q(\zeta_3)\) is disjoint from their composite, since every quadratic character of \(S_3\times S_3\) is a product of the two signs. The total group is \(S_3\times S_3\times C_2\).

Moreover after any fixed number of previous *actual rows* at the same scalar \(u\), list the quadratic subfields of their combined Galois field and \(\mathbb Q(\zeta_3)\). With independent previous rows their discriminant classes are products of a fixed number of polynomial-height denominators/integers, hence their squarefree representatives have polynomial height. Apply §2 to forbid the next row's two individual discriminants and their product landing in any of that finite list. The cost, after learning all earlier rows, is still \(O_\eta(nM^\eta)\). Any nontrivial common normal quotient of the new \(S_3\times S_3\) field and the previous composite would have a quotient of order two: it is solvable and the abelianization of \(S_3\times S_3\) is \(C_2\times C_2\). This contradicts the class exclusion. Therefore a true layer with \(n^{1+\delta}\) rows can select any fixed number of rows with disjoint splitting fields over \(\mathbb Q(\zeta_3)\), successively, for fixed \(\delta>0\) by choosing \(\eta\) small in the power-height regime. More generally one needs merely that the genuine row count exceeds the displayed deletion bound. This is an adaptive field-independence statement, not a statement of independence conditioned on a preassigned prime.

## 4. Unmarked rank-zero primes versus marked rank-one generators

At a good \(p\) (discard \(p\mid 6\kappa k C C_2\)), the earlier fibre and Picard computation gives
\[
 r_p=o_h+o_\zeta+d-2,
\]
where \(o_h,o_g\) are the root orbit counts, \(o_\zeta=1\) for \(p\equiv2\pmod3\) and \(2\) otherwise, and \(d\) is the invariant dimension of \(\operatorname{sgn}(h)\otimes\operatorname{Std}(g)\) under Frobenius. All geometric nonzero sections have height at least \(1/2\), from the three \(I_2\)'s and the height formula, so there is no geometric MW torsion. Rank zero thus means trivial MW and occurs exactly when both \(h,g\) are irreducible modulo \(p\) and \(p\equiv2\pmod3\). For a retained row this has natural prime density \(1/18\) by [Chebotarev's conjugacy form](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko.pdf): each \(S_3\) contributes its two 3-cycles out of six, and the independent \(C_2\) half its elements. Further finitely many disjoint rows allow any compatible sequence of their cycle types and the one common cyclotomic sign, with the corresponding positive density. These statements are for each selected collection, not an unconditional uniform estimate in the original size-dependent prime bank.

A native prime mark \(p\mid u\) for the specific triple chosen above **cannot** be any of these rank-zero primes, since \(h(-d)=u\) gives it an actual root. However at a good marked \(p\equiv2\pmod3\), if \(h\) has a unique root and \(g\)'s Frobenius is even (irreducible or fully split), then \(r_p=1\) and the line section
\[
              P_\gamma:\ (X,Y)=(z,-\gamma),\qquad \gamma=-d\bmod p
\]
generates the full \(\mathbb F_p(z)\) MW group. In fact it is disjoint from the zero section; at the \(I_2\) indexed by \(\gamma\) it meets the identity component \(X+Y=0\), and at the other two it meets the conic. Its height is \(2-2/2=1\). It cannot be a proper multiple, because the putative divisor would have height at most \(1/4\), below the geometric lower bound. This neither asserts that many already marked primes have this factorization type nor replaces their exact carry information.

## 5. Explicit generators in every \(d=0\) modular type

Whenever \(d=0\), there is a slightly stronger lattice statement. The rational sections \(P_\gamma\) for the rational roots of \(h\), together with the infinity section \(Q\) if \(p\equiv1\pmod3\), generate the entire group. Here \(Q\) is either of the two nonzero exceptional sections at infinity (the other is \(-Q\) because the infinity line cuts the three sections \(O,Q,-Q\) and \(O\) is the flex). Their span already has the rank \(o_h-1+(o_\zeta-1)\) from the formula.

For split \(h\), the three sections \(P_i\) sum to zero since the line \(X=z\) cuts them. The height Gram of two has diagonal \(1\) and off-diagonal \(-1/2\): the distinct physical lines meet once at \([1:0:-1:0]\) (not a blown-up point), neither meets \(O\), and at precisely one \(I_2\) both meet the nonidentity conic. For the type with one root, there is the one vector of height \(1\), and for irreducible \(h\) none. The section \(Q\) has height \(1/2\), disjoint from \(O\) and on the nonidentity conic at all three \(I_2\)'s. It is orthogonal to every \(P_i\): they are disjoint, and share the nonidentity component at two \(I_2\)'s, accounting for \(1\) in the pairing formula. These computations justify the rank assertion without an unspecified independence assumption.

There is no extra finite-index lattice. The squared covering radius of the split-root rank-two hexagonal lattice is \(1/3\): triangulate by unit equilateral triangles. The single-root line has radius squared \(1/4\). The independent infinity line adds squared radius \(1/8\). Thus a point outside the displayed lattice could be translated by a displayed lattice vector to a nonzero section of height at most \(1/3+1/8=11/24<1/2\), impossible.

In every good modular type, whether \(d=0\) or not, the number of rational sections whose physical image has degree at most \(D_0\) is uniformly \(O((D_0+1)^{5/2})\). The geometric MW lattice has rank \(10-(2+3)=5\). For a nonidentity section with image curve of degree \(\le D_0\), its intersection with \(O\) is the multiplicity of the physical image at the corresponding blown-up base point, at most \(D_0\). Its height is therefore at most \(2+2D_0\). Distinct sections have difference of height at least \(1/2\). Euclidean disjoint-ball packing in the five-dimensional height space gives the uniform bound. This is a statement about single-sheet section menus, not the two-sheeted obstruction.

[Exact regression](../experiments/check_support_full_line_galois.py) checks all polynomial transformations, the three norm completions, the unit-ratio identity, and finite rank-zero/rank-one factorization fixtures. None of these gates prove the eighth main theorem.
