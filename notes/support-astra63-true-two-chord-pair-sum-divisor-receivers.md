# Fifth-to-fourth-scale true two-chord receivers from integer pair-sum divisibility

**Proved receivers for the two genuine directions; the requisite labels are
not supplied.** We count genuine integer rectangles from
[the two-axis supply](../checkpoints/original-two-genuine-chord-directions.md),
with both axis differences nonzero, unequal up to sign, and occurring as
actual one-root score differences. Heights are polynomial in \(n\);
write \(L=n^{o(1)}\) for fixed-degree divisor and height losses. No old
prime or uniqueness of a lift from a residue is needed.

## 1. The actual twelve-slot record

After the fixed integer depression and rescaling of the cubic, use
\(g(x)=x^3+\kappa x\) and positive actual transformed roots on a large
monotone shell. A negative shell can be reflected. There are four
actual ordered binary pairs at each record, indexed by the four
corners, with root sums \(U_i\), signed root differences \(r_i\),
and scores \(Z_i\). Thus
\[
                         4Z_i=U_i(U_i^2+3r_i^2+4\kappa).              \tag{1}
\]
All \(U_i>0\). Restrict to proper original octets, so in particular
\(r_i\ne0\); the external witnesses may repeat, but need not do so.
The two prescribed witness pairs provide four true roots \(a_1,a_2\)
and \(b_1,b_2\) with
\[
 Z_{ij}=W-\alpha_{ij},\qquad
 \alpha_{ij}=g(a_i)+g(b_j).
\]
The known true axis values are, up to the chosen signs, \(h\) and \(k\).
The six pairwise score differences are among
\(\pm h,\pm k,\pm(h+k),\pm(h-k)\) and are all nonzero.
For each actual octet the witness multiplicity is at most \(L\).
For each witness quadruple and one prescribed true corner score the
remaining three scores are fixed; their genuine binary decompositions
cost at most \(L\). These are true integer statements.

## 2. Early pair-sum ratios and the degenerate conic

For any two different corners \(i,j\) let \(v=Z_j-Z_i\ne0\).
An early supplied rational ratio \(U_j/U_i=a/b\), in lowest terms,
gives \(U_i=bt,U_j=at\) with \(t\mid4v\) by (1). Thus a ratio gives
at most \(L\) possible ordered pairs \(U_i,U_j\). More generally,
suppose the two sums themselves have already been specified.
Then (1) forces
\[
 U_j r_j^2-U_i r_i^2=C,\qquad
 3C=4v-(U_j^3-U_i^3)-4\kappa(U_j-U_i).                                \tag{2}
\]
If \(C\ne0\) this equation has at most \(L\) solutions of the original
polynomial height, **uniformly** in the two sums. To see this evaluate
\[
 X^2-U_iU_jY^2=U_j C,\qquad X=U_jr_j,\quad Y=r_i.
\]
If \(U_iU_j\) is a square, ordinary factorization gives the bound.
Otherwise write it as \(d e^2\) with \(d>1\) squarefree. The algebraic
integer \(X+eY\sqrt d\) in the real quadratic field has fixed nonzero
norm \(U_jC\), so there are at most \(\tau(|U_jC|)^2\) possibilities for
its principal ideal, uniformly in the field. This follows from ideal
factorization, with at most two distinct prime ideals over any rational
prime. Generators of one principal ideal differ by a unit. Both absolute
embeddings of the original generator are at most polynomial height,
and bounded below by the reciprocal of a polynomial height by its
nonzero integer norm. At most \(O(\log(3M))\) units can relate such
generators: any nontrivial real quadratic unit of absolute value
strictly greater than one is at least the golden ratio, by its
integral trace and norm \(\pm1\). This proves the uniform claim.
There is no field-dependent constant or deleted nonsplit case.

If \(C=0\), do **not** attempt a uniform fixed-\(U_i,U_j\) bound. Instead
pay all such records globally, even without any early ratio. Choose
the first genuine binary pair in at most \(n^2\) ways. Its
\(U_i r_i^2\) is a nonzero polynomial-height integer. Equation (2)
now prescribes that same \(U_j r_j^2\); ordinary divisors give at most
\(L\) choices for \(U_j,r_j\), hence for the second genuine binary pair.
Their score difference determines one of \(h,k,h+k,h-k\) with sign.
Choose the other free axis witness pair in at most \(n^2\) ways.
The known difference then determines the remaining axis exactly; its
witnesses have at most \(L\) choices by the true cubic chord bound.
Finally the other corner scores and their binary decompositions
are forced up to \(L\). Thus all degenerate records, for any of
the six pairs of corners, cost at most \(Ln^4\). This also proves the
degenerate bound for opposite corners where the known difference
need not itself be a one-root chord.

Combining the two cases: for each witness quadruple choose at most
\(J\) exact rational ratios, with any choice of the affected two
corners, **before seeing those corner pairs**. The covered proper
true records are at most
\[
                              L(J+1)n^4 .                           \tag{3}
\]
The same is true for an equally small menu of ordered pairs of
specified sums. To count at \(C\ne0\), one of the actual solutions
to (2) determines \(W\) from its binary score, after which the whole
record has fibre at most \(L\).

## 3. A genuinely joint, multiplicative receiver with an unknown centre

The two axes together give a more flexible receiver. Fix the four
witnesses as above and define the nonzero polynomial-height integer
\[
                       B=\prod_{i<j}4(\alpha_j-\alpha_i).
\]
If a prime \(\ell\nmid B\) divides \(U_i\), it cannot divide any
other \(U_j\): by (1) it would then divide their true score difference
in \(B\). Also \(W\equiv\alpha_i\bmod\ell\). This gives the following
criterion for a supplied integer polynomial equation
\(F(U_1,U_2,U_3,U_4,W)=0\), chosen from an early, witness-wise menu.
Assume the coefficients and degrees have fixed polynomial-height
and bounded-degree controls, respectively. For at least two different
indices \(i\), require
\[
                F\big|_{U_i=0,\ W=\alpha_i}
                    = c_i\prod_{j\ne i}U_j^{m_{ij}},\qquad c_i\ne0.   \tag{4}
\]
Constant monomials are allowed. Then every prime divisor of the
two indicated \(U_i\)'s divides the fixed nonzero \(B\prod c_i\).
Otherwise reducing at such a prime makes (4) a nonzero monomial in
units. This argument does not know \(W\) in advance.

There are only \(M^{o(1)}\) possibilities for a positive integer
\(U\ll M\) whose prime divisors all divide a fixed nonzero
\(N\ll M^{O(1)}\), uniformly in \(N\). For every fixed small
\(\epsilon>0\), the number is at most
\[
             O(M^\epsilon)\prod_{p\mid N}(1-p^{-\epsilon})^{-1}.
\]
The logarithm of the product is \(o(\log M)\): primes up to
\(\sqrt{\log M}\) contribute \(O_\epsilon(\sqrt{\log M})\),
and each of the other \(O(\log M)\) primes contributes
\(O_\epsilon((\log M)^{-\epsilon/2})\).
It follows from (4) that the two needed sums each have an \(L\)-size
menu, and (2)--(3) again bound all records by \(L(J+1)n^4\).

This criterion includes any exact prescribed multiplicative monomial
value of the raw pair sums involving at least two of them, after
clearing negative exponents. For instance the horizontal ratios
can be equal without either ratio being prescribed: the single
cross product condition \(U_{11}U_{22}=U_{12}U_{21}\) suffices.
All three pairings of four indices are covered, as are rational
reciprocal equations
\[
                       \sum_i \frac{c_i(W)}{U_i}=c_0(W)
\]
with two or more coefficients \(c_i(\alpha_i)\ne0\), by clearing the
denominators. Coefficients can vary with the witness quadruple.
A coefficient \(c_i(W)=Z_i=W-\alpha_i\) alone has zero boundary and
**does not** satisfy (4). By contrast the use of the *other corner's*
score \(Z_j\), \(j\ne i\), as numerator gives the nonzero true value
\(\alpha_i-\alpha_j\) at that boundary. Such crossed reciprocal
relations genuinely use both actual axes and all true corner score
differences. A congruence of these expressions at one old prime
is not the exact equation and is not paid by this argument.

The output count is a receiver, not a structural decomposition.
In the bottom-saturated lower supply the two chord directions
are genuine, but no early monomial or reciprocal relation is known
to capture a sufficient fraction of them. None of the bounds alone
settles the unrestricted eighth moment. No computation is used
in this proof.
