# One honest squareclass recovers the full true marked block

**Proved squareclass-to-integer selector on the real positive marked mass.
Not a proof that the selector's input class is predicted by the other
block.** One globally chosen integer shift and one combined rational
squareclass determine all four actual roots and both native prime labels,
up to divisor multiplicity, at a supplied exact nonzero level. Neither
a bound on an individual horizontal atom, a long-gap assumption, nor
a character mean at the actual crossed primes is needed.

## 1. Real levels and two integral invariants in the correct scales

Write \(F(X)=\alpha X^3+\beta X^2+\gamma X+\zeta\) for the original
integral cubic (\(\alpha\ne0\)), \(d_0=F(a)+F(b)-F(c)-F(e)\ne0\).
The actual block has original horizontal \(H_0=a+b-c-e\ne0\),
nonzero ordinary resultant \(R_0=(a-c)(a-e)(b-c)(b-e)\), and true
distinct crossed labels \(q,s\) with
\[
       q\mid a-e,\quad s\mid b-c,\qquad \gcd(qs,d_0H_0)=1.
\]
All label bands have fixed positive polynomial exponents in \(n\),
\(n\ge M^\sigma\). Coefficients and data are of polynomial height in
\(M\); this covers fixed cubics and the normalized affine records
where these native hypotheses hold.

In original coordinates put \(D=3\alpha\) and transform the
coordinates to \(w=D X+\beta\); omit the scale primes from the
native labels. For the monic depressed cubic \(w^3+kw\), where
\(k=9\alpha\gamma-3\beta^2\), use the normalized exact level
\(d=27\alpha^2d_0\), horizontal \(H=D H_0\), quadratic defect \(Q_0\)
in the normalized coordinates, and \(R=D^4R_0\).
As usual
\[
 N=H(4d-H^3-4kH)/3,\qquad
 W=(H^3-3kH-d)^2+12kH^4,\qquad
 U=NW,\qquad
 4D^4 R_0=Q_0^2-N.
\]
If already in a monic depressed integral normalization, instead take
\(D=1\) and \(d=d_0\) initially. The four-point identity makes \(N,U\)
integers on each true block. Use the
[positive per-label \(NW\) refinement](combined-mark-quadratic-class-bound.md#4-transfer-to-genuine-crossed-axes):
\(U\ne0\) and \(q,s\) are units on \(U\) for the actual retained
records; the stronger fact that \(U\) is a square at both is inherited
but not used in the new proof. No implication from a formal congruence
to a unit is assumed.

For a supplied integer shift \(j\) define the original-scale integers
\[
        b_0=q s H_0,\qquad A_j(B)=R_0+j b_0,\qquad
        E_j(B)=[U(B) A_j(B)]\in\mathbb Q^\times/\mathbb Q^{\times2}.
\]
The coefficient \(b_0\) here is a genuine whole-record label, not
an externally selected random residue. The arithmetic framework
of [native resultant shifts](native-resultant-shift-curvature-and-balancing.md)
supplies the exact pole property
\[
                \ell\mid H_0,\quad \ell\nmid d_0
                \quad\Longrightarrow\quad \ell\nmid R_0.
\tag{1}
\]
It follows simply from the true equation
\(d_0=(3\alpha S+2\beta)(ce-ab)\bmod\ell\) at
\(S=a+b=c+e\bmod\ell\) and \(R_0=(ce-ab)^2\bmod\ell\).
No condition on the size or exponent of any factor of \(H_0\) is
necessary.

## 2. Choose one common shift without losing the genuine marked mass

Take \(1\le j\le L=\lfloor M^\lambda\rfloor\) for any fixed
\(\lambda>0\). Let
\[
             K_0(d_0)=|6D d_0|\prod_{\ell\ {\rm prime},\ \ell\le\log(3M)}\ell .
\]
This nonzero common mask has polynomial height by the elementary
prime product estimate. It depends on the exact level, not on any
individual root or native label. For a fixed real record \(B\) call
a shift good if all of the following hold:
\[
 \begin{split}
 v_q(A_j)=v_s(A_j)=1,\qquad&
 \gcd(|U|,|A_j|)\text{ supported on }K_0(d_0),\\
 &N-4j q s D^3H\ne0.
 \end{split}                                                     \tag{2}
\]
The first rule also ensures \(A_j\ne0\).

The fraction of rejected shifts is \(o(1)\) **uniformly in every
actual record with the above fixed height constants**. At a home
prime \(r=q\) or \(s\), \(R_0\) is divisible by \(r\), and \(b_0/r\)
is a unit. Thus exactly one residue of \(j\bmod r\) causes depth at
least two, losing at most \(L/r+1\) shifts. For a prime
\(\ell\mid U\) outside \(K_0(d_0)\), if \(\ell\mid b_0\), then it
cannot be a home prime because \(U\) is a home unit. It must divide
\(H_0\), so (1) makes \(A_j\) a unit for every \(j\). Otherwise
\(\ell\mid A_j\) prescribes one residue class modulo \(\ell\).
All such \(\ell>\log(3M)\); there are \(O(\log M/\log\log M)\)
of them by the one polynomial-height integer \(U\). Thus they
delete at most
\[
        O\!\left(\frac{L}{\log\log(3M)}
                   +\frac{\log(3M)}{\log\log(3M)}\right)
\]
in total. Finally the nonzero coefficient \(4q s D^3H\) in the last
rule permits at most one forbidden integer \(j\). Divide by \(L\)
and use the positive exponent of \(L,q,s\). The bound holds even
when \(\gcd(|U|,|A_j|)\) is numerically large at masked primes,
and never treats a pair-dependent mask as two independent variables.

Given any positive **actual** marked measure, first average the
failure fraction of (2) for fixed true records over \(j\), then
sum with their actual weights. This gives one common shift \(j\)
retaining \(1-o(1)\) of the input mass. For the marked-pair
measure apply the union bound to its two records and average
the true pair weights. Thus the surviving *same common shift*
retains the \(p,d_0\)-only marked square lower, whenever one
starts from that true lower with the unit-\(U\) refinement
already applied to its records. No independently resampled
levels or labels are used. On near-square-root axes one may
simultaneously keep the stronger curvature and exact-band
properties of the earlier notes if their additional inequalities
hold; none is needed for (2).

## 3. A supplied single squareclass is a full numerical selector

Fix the true exact \(d_0\), the global shift \(j\), and a single
rational squareclass \(e\); vary both true \(q,s\) and all actual
roots. Consider only records satisfying (2) and \(E_j=e\).
If the class is realized it has a signed squarefree integer
representative of polynomial height, from any realizing \(UA_j\).
Outside the prescribed support \(K_0(d_0)\), the factors \(U,A_j\)
do not share any prime, not just no common odd prime. The odd
support of **each** must then lie on \(K_0(d_0)\operatorname{sf}(e)\),
since any exterior odd prime is visible in the product. There
are only \(M^{o(1)}\) possible ordered signed classes
\[
                            e_U=[U],\qquad e_A=[A_j]
\]
from the divisor-size mask and sign menu. Large even powers at
masked or unmasked primes cost nothing in this argument.

By the
[uniform fixed combined class bound](combined-mark-quadratic-class-bound.md),
each resulting \(e_U\) leaves only \(M^{o(1)}\) normalized \(H\)'s
at the specified \(d,k\), including the singular and pure cases
covered there. On the other hand \(\operatorname{sf}(e_A)\)
contains both true \(q\) and \(s\) by (2), and it has only \(O(1)\)
prime divisors in their two fixed polynomial-size bands. Thus
the two genuine labels have a bounded menu; no older exact
\(q,s\) lock is required. If the two bands overlap allow the
finite possible orderings. The same argument would give the
finite label menu from \(e\), since \(U\) is a home unit.

For fixed \(H,q,s,j,e_A\), represent \(A_j=e_A z^2\)
with \(e_A\) now its signed squarefree representative and
integer \(z\ne0\). The normalized resultant identity gives
\[
             Q_0^2-e_A (2D^2z)^2=N-4j q s D^3H\ne0 .        \tag{3}
\]
All entries and the nonzero right side have polynomial height.
The [uniform inhomogeneous binary norm count](pair-sum-norm-bands.md#why-the-norm-estimate-is-uniform)
gives \(M^{o(1)}\) possibilities for \(Q_0,z\), including
the split sign case. The normalized \(H,Q_0,d\) fix \(R_0\)
through its identity above. The four signed actual gap
factors of \(R_0\) leave \(M^{o(1)}\) shapes; the prescribed
true nonzero score determines at most two translations after
the exact nonzero \(H\) is fixed. Thus \((d_0,j,E_j)\) selects
only \(M^{o(1)}\) full genuine blocks and their actual \(q,s\).
The additional small label \(p\) costs at most divisor
multiplicity on the genuine gaps, even if not supplied.
Every part is uniform over the height constants and realized
class, with no equidistribution or average class number input.

## 4. Weighted consequence and what is not selected

At the real \(p,d_0\) marked square write \(P=n^a\),
\(Q=n^b,\ S=n^{b'}\), and \(T\ge n^{5+\delta}\).
After first supplying the *whole first record*, an arbitrary
list of \(J\) exact target combined classes costs
\(M^{o(1)}J n^4/P\) across all original marked bins, by
§3 and the actual raw \(M^{o(1)}n^4/P\) first-record budget.
This includes prescribed relative class menus because the first
record's class is already known. In particular the genuine
equal-combined-class diagonal costs fourth scale, and a menu
\(J\le n^{1+\delta-a-\xi}\) with fixed slack \(\xi>0\) gives a
power-small fraction of the \(T/P^2\) squared lower. This is
stronger than a menu of the old \(NW\) class alone, which still
left an unspecified root at fixed \(H,d_0\).

For a directly forced consequence, let the known first record
supply any nonzero polynomial-height mask, and also exempt from
the target odd-class support its **own** \(q,s\), not known
when the first record was exposed. If the target's remaining
outside odd support is at most \(V\), first enumerate its possible
native labels at cost \(O(QS)\), then enumerate the signed
outside integer and the masked odd divisors. This gives
\(O(VM^{o(1)})\) classes per supplied label pair, so the total
actual count is
\[
                              M^{o(1)}V Q S n^4/P .
\]
It is negligible if \(V\le n^{1+\delta-a-b-b'-\xi}\), under
the strict inverse margin. Thus the combined code has a genuinely
large additional odd part beyond the known first mask **and beyond
its own native marks**, in the original \(p,d_0\) product weights.
No analogous claim is made if the entire large dyadic bands are
masked; those would not be a polynomial-height supplied support,
and \(U\) could have incidental primes in those bands.

The new one-class code is an exact arithmetic selector; its own
class was not shown to be forced in a short list derived from
the source, nor is any scalar eighth bound asserted. The remaining
quantitative question is what original cubic equality forces
about the distribution or relation of these actual complete-block
classes.

## 5. Optional exact recovery from the entire native prime bands

At the critical near-square-root axes one can strengthen the
bounded-label menu for the shifted factor itself. In the shift
range of the [long-record curvature estimate](native-resultant-shift-curvature-and-balancing.md),
take \(L=M^\lambda\) now satisfying in addition
\(L\gg\max(Q,S)\), while keeping
\(\lambda+\beta_*+2\rho<1\) and
\(3\lambda+2\beta_*+12\rho<2\), where \(QS\ll M^{\beta_*}\).
Do not impose the earlier \(L<\min(q,s)\) for this variant:
at the critical exponents \(\beta_*\) near \(1/2\) and each
prime height exponent near \(1/4\), such wider \(L\) fits
with slack for sufficiently small \(\rho\).

For any fixed true record, a foreign prime \(r\) in either
**entire** native dyadic band, with \(r\nmid d_0\), cannot
divide both \(b_0\) and \(R_0\): if it did, since it is not
the home's \(q,s\), it would divide \(H_0\), contrary to (1).
For each such prime at most \(L/r+1\) shift choices can
give \(r\mid A_j\). Sum over both bands: the elementary
dyadic prime bound \(O(Q/\log Q)\) and its analogue for
\(S\) give \(O(L/\log M)\) rejected shifts. Home parity
exceptions are \(O(1+L/Q+L/S)\). Thus on \(1-o(1)\) of
all shifts the complete native-band parity support of
\([A_j]\) off \(d_0\) is **exactly** the two home primes.
For an exclusive pair the support of
\([A_{j,1}/A_{j,2}]\) there is exactly the four home primes,
with signs of the original valuations specifying which
numerator/denominator. A squareclass alone forgets these signs.
Within the bands the complete split is exact, not a list
obtained by testing other hypothetical prime pairs.
The combined \(E_j\) may still contain unrelated band factors
from \(U\); §3 separates the shifted factor before using this
stronger recovery.

This observation needs no mask that is the product of the full
large prime bands. The unsuitable shifts were removed by an
elementary union bound on actual divisibility. When also selecting
the private shifted moduli from the curvature estimate, mask \(d_0\)
and the displayed home labels as there; the new outside moduli of
the shifted \(A_j\)'s then avoid every prime in both bands, not
merely foreign labels of the two blocks.

One may simultaneously require §2's code condition across a
slowly growing shared finite shift list and all the private shifted
contacts, under the stronger critical-scale assumptions. For instance
take \(m=\lfloor(\log\log(3M))^{1/2}\rfloor\); the uniform
\(O(1/\log\log(3M))\) loss of §2 and \(O(1/\log M)\) loss
here are still \(o(1)\) in union over its \(m\) independently
drawn shifts. The proof of the private contacts conditions on
the other shifted values of each real pair, whose product has
logarithmic height \(O(m\log M)\), and uses only restricted
divisors of fixed polynomial size. Averaging the true pair weights
over all shifts therefore yields one list retaining their
joint \(1-o(1)\) good fraction. The old \(L<\min(q,s)\) was
used only to bound native exceptions by a constant; the above
bounds substitute for it, while the real spacing and curvature
inequalities are unchanged.

The [exact regression](../experiments/one_squareclass_full_native_code_checks.py)
checks the combined support and the quotient norm on the genuine native
fixture, and separately checks the \(D^3H\) and \(D^4R_0\) scales for
a mixed-coefficient original cubic. It is not a numerical test of a
uniform point-count or of the positive inverse.
