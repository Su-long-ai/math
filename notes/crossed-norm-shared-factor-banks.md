# Crossed norm with independent genuine normalized resultant factors

This is a second direct combination of actual resultant and norm
marks, alongside the [resultant-difference banks](crossed-norm-and-resultant-prime-bank.md).
Here the banks are literally shared across the two sides, which avoids
a compatibility matrix loss. The price is a different arithmetic
congruence: this marks actual cross factors, not \(R-R'\).

Use the actual roles, exact \(D\), gaps \(L=h_1,H=h_2\), and
crossed Gaussian norm \(N=[D-H(C_1+C_s)]^2+(LH)^2\) from
[the crossed-norm theorem](cross-norm-adaptive-resultant-curves.md).
The two **true normalized** resultants are
\[
 r_1=R/(LH)=(x_2-x_1)(y_2-y_1),\qquad
 r_2=R'/(h_s h_4)=(x_4-x_s)(y_4-y_s).
\]
For odd primes \(q_1\asymp n^b,\ q_2\asymp n^c\) choose either
one or both actual endpoint congruences for each:
\[
 x_1\equiv x_2\bmod q_1,\quad x_s\equiv x_4\bmod q_2,
\]
and optionally also \(y_1\equiv y_2\bmod q_1\) and/or
\(y_s\equiv y_4\bmod q_2\), respectively. Let \(a_i\in\{1,2\}\)
be the number chosen on side \(i\). All four expressions are
in actual integral affine coordinates, and the bands may
exclude finitely many primes from the fixed cubic.

**Claim.** At \(M\asymp n^2,\ T\ge n^{5+\delta}\),
\(0<\delta<1\), take a split-prime norm band \(p\asymp
n^{1+\kappa},\ p\equiv1\bmod4\). For each fixed pair \(q_1,q_2\)
in distinct chosen bands, the genuine selected tuples with
\(p\mid N\), all chosen endpoint congruences, \(N r_1 r_2\ne0\),
and the full public predicate have summed mass
\[
          \gg \frac{T}{q_1^{a_1}q_2^{a_2}\log(2n)}
              \quad\text{over }p, \qquad
                 \kappa+a_1 b+a_2 c<\delta .              \tag{1}
\]
They have \(q_i^{a_i}\mid r_i\), in particular a genuine
square pitch on each normalized resultant if both endpoints
are chosen. With one endpoint each, the sum over all three
independent prime labels is \(\gg T/(\log(2n))^3\).
With both each it is \(\gg T/(q_1^\ast q_2^\ast(\log(2n))^3)\),
where \(q_i^\ast\) denotes the size of the corresponding band.
No prime power is asserted for \(R-R'\).

## 1. Positive actual equality of the two endpoint banks

For each \(q_i\), bank an actual ordered chord by its chosen
one or two endpoint residues, calling \(G_{i,u}(\xi)\) its
true phased score sum. There are at most \(q_i^{a_i}\) banks.
Their total phased score sum is \(|F(\xi)|^2\). Therefore the
actual scalar count \(J_{q_1,q_2}\) under the displayed equalities
of residue banks equals
\[
 \int \left(\sum_u |G_{1,u}(\xi)|^2\right)
       \left(\sum_v |G_{2,v}(\xi)|^2\right)\,d\xi
             \ \ge\ T/(q_1^{a_1}q_2^{a_2}).              \tag{2}
\]
The conjugate partners are the actual roles \(1,2\) and \(s,4\).
For \(D=V_1+V_s=V_2+V_4\) exact, the crossed pairing
\((1,s)/(2,4)\) has the **same joint bank** \((u,v)\) on both sides.
Remove \(D=0\) and \(LH=0\), at fourth and fifth scale
respectively. Condition (1) ensures this is negligible
in (2). Call the remaining scalar mass \(J\).

For each exact \(D\) and joint bank, use the true inner label
\((C_1+C_s,L)\) and the true outer ordinary label \(H\).
Their total weights are **identical** before the \(p\)-test:
each is an ordered two-chord representation of \(D\), with the
same actual residues and the same first-role nonzero length
constraint. If that total is \(m_{D,u,v}\), then
\[
                       \sum_{D,u,v} m_{D,u,v}^2=J .
 \tag{3}
\]
This exact identity is stronger than using \(T\) as a
generic modular off-diagonal budget, and does not require
any typicality in \(q_1,q_2\).

## 2. The signed prime transfer

At each split \(p\) choose \(\iota_p^2=-1\bmod p\).
On the same exact \(D\) and joint bank, match the inner
unit \(a=C_1+C_s+\iota_p L\) to \(H=D/a\bmod p\), retaining
\(p\nmid D\). The total summed inner centered variance is
\[
                         O(M^\eta[P n^4+J])
\]
at \(P=n^{1+\kappa}\): the true exact \((D,C_1+C_s,L)\)
diagonal, summed over the banks, is at most the fourth
scale by the ordinary gap profile. Every pair of distinct
exact inner labels colliding at \(p\) has \(p\) dividing
their fixed nonzero squared distance. Its bounded number
of prime labels charges at most the **same-bank** squared
total (3), not \(T\). The outer additive variance, summed
over the banks, remains \(O(M^\eta P n^4)\) by the
ordinary-gap large sieve. Both arguments retain fixed
profiles as \(p\) varies.

There is no operator norm loss, since only identical
joint banks are compared. In each bank, permutation
and unit recentering give Cauchy error \(O(M^\eta
\sqrt{P n^4(Pn^4+J)})\) after summing \(p,D,u,v\).
The principal term is \(J\sum_p(p-1)^{-1}\) up to
\(O(J/P)\), by prime labels of the actual nonzero product
\(DH[(C_1+C_s)^2+L^2]\). This is a negligible error
relative to \(J/\log n\) once \(Pn^4\) is power-smaller
than \(J\), which follows from (1) and (2).
All aligned tuples satisfy genuine \(p\mid N\).

Because \(LH\ne0\), the norm never vanishes; its polynomial
height bounds its prime labels. Thus all the full public
predicate exceptions, and the absolute fourth-scale same-gap
branches if desired, can be trimmed after summing \(p\),
at \(O(M^\eta n^5)\) cost per fixed \(q_1,q_2\).
This is negligible under (1). Now the actual distinct
endpoints automatically give \(r_i\ne0\), and the prescribed
one or two genuine factors give \(q_i^{a_i}\mid r_i\).
Each true tuple supports boundedly many \(q_i\) labels
in its power band, because it has a fixed nonzero actual
cross factor. Summing (1) proves the stated aggregate counts.

This gives a directly normalized residue pattern on the
same actual norm-tag family. One still needs an upper
on the true normalized values jointly with \(N\) (for example
a short exact hypersurface list). A square modulus on an
actual factor is not such a list.
