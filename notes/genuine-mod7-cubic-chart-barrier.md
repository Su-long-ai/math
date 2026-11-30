# Genuine four-exclusive points outside every low-degree polynomial chart through the point

**Exact pointwise obstruction, not an averaged counterexample.**
For the pure-cube nonzero level with four signed coordinates, a
\(7\)-integral point with all four signed cubes \(+1\bmod 7\)
lies on no nonconstant rational polynomial curve of degree at
most three **at a rational parameter**. The
[four-exclusive-prime construction](genuine-four-exclusive-open-pair.md)
admits such residues on **both** actual blocks at their same
\(d\equiv4\bmod7\), without weakening the other actual
long, primitive, marked, public and secant tests. Therefore
the [complete cut for polynomial twisted cubics](all-pure-cube-polynomial-twisted-cubics.md)
cannot close the generic residual by a pointwise cover of
these marked pairs, even when one additionally allows
polynomial plane cubics.

## 1. An exact small finite-field lemma

Take four polynomials \(f_i\in\mathbb F_7[t]\) of degree
at most three, all with \(f_i(0)^3=1\). Suppose the
**formal polynomial** identity \(\sum_i f_i^3=4\) holds.
Divide each \(f_i\) by its constant term: this changes
none of the cubes, and the normalized polynomials all
have constant term one. There are \(7^3=343\) possibilities
for each.

At each \(t\in\mathbb F_7\) the four cube values, in
\(\{0,1,-1\}\), are either four \(+1\)'s, or one zero and
three \(-1\)'s. Thus all four polynomials have the same mask
\(P\) of plus positions among the six nonzero \(t\)'s, and
their four zero masks partition the complement of \(P\).
Group the normalized polynomials by \(P\). For each unordered
pair from one group (allowing repeats), discard overlapping zero
masks, and record the union mask \(Z\) and the exact nine
nonconstant coefficients \(\mathbf c\) of the sum of the
two cubes. The two pairs can form a nonconstant identity
exactly when one such key \((Z,\mathbf c)\) has key
\((P^{\complement}\setminus Z,-\mathbf c)\) in the same group
and a nonconstant representative occurs for at least one of
these keys. The all-constant tuple may be ignored, but a
duplicate key with a nonconstant representative must be kept.

The [exhaustive integer certificate](../experiments/mod7_cubic_chart_barrier.py)
checks all 343 normalized polynomials, 809 admissible unordered
pairs, and zero such nonconstant complement keys. Its coefficient
multiplication is ordinary polynomial convolution before reducing
modulo seven, not just comparison of the seven polynomial
values. The exact mask check is only a screening device for
the formal coefficient identity. The independent
[Lean formalization](../GoldbachResearch/Mod7NormalizedCubicCertificate.lean)
uses the two local pair conditions and compares all 1,484
ordered pair signatures, with the polynomial-to-coefficient
bridge proved in Lean. The final finite check uses
`native_decide`; there is no `sorryAx`.

The degree limit is genuinely sharp for this residue-field
test. At degree four, the coefficient vectors, in ascending
order,
\[
 (1,0,1,0,1),\quad (1,0,4,0,1),\quad
 (1,3,6,1,3),\quad (1,4,6,6,3)
\]
give a nonconstant exact identity with sum of cubes \(4\) in
\(\mathbb F_7[t]\), and all have constant \(1\). This does not
claim an integral lift of those quartics.

## 2. The obstruction includes arbitrary coefficient denominators

Suppose \(x_i(t)\in\mathbb Q[t]\), each of degree at most
three, give a nonconstant polynomial map to
\(\sum z_i^3=d\), at \(t_0\in\mathbb Q\) passing through
a \(7\)-integral point whose four signed cubes are all
\(1\bmod7\). Shift \(t_0\) to zero and write the
nonconstant coefficients \(a_{ij}\) in \(x_i(t)\).
Take
\[
       \mu=\min_{a_{ij}\ne0,\ j\ge1}\frac{v_7(a_{ij})}{j},
       \qquad \pi^6=7.
\]
In the totally ramified local extension
\(\mathbb Q_7(\pi)/\mathbb Q_7\) (Eisenstein), the residue
field is still \(\mathbb F_7\); normalize \(v_\pi(\pi)=1\).
The exponent \(-6\mu\) is integral. Substitute
\(t=\pi^{-6\mu}u\). Every new nonconstant coefficient has
nonnegative valuation \(6v_7(a_{ij})-6j\mu\), and at least
one valuation is zero. The constant terms are unchanged and
integral. Reduction gives a **nonconstant formal** identity
over \(\mathbb F_7[u]\) contrary to §1. Thus no denominator
condition on the original rational parametrization is
needed. The same argument works at a \(\mathbb Q_7\)-
rational parameter in a \(\mathbb Q_7\)-polynomial map.

In particular, for a smooth rational twisted cubic with
one infinity point, the unique infinity point is rational,
the normalization is \(\mathbb P^1\), and making that point
the parameter infinity gives a polynomial map of degree
three. Any rational affine point then has a rational
parameter. The assertion also excludes a rational
polynomial parametrization at a smooth rational point of
an integral plane cubic: normalization is an isomorphism
there. It does **not** claim to exclude a singular plane
cubic incident only through nonrational branches above the
point, or arbitrary rational curves with several poles.

## 3. The two genuine prime-marked blocks can both satisfy it

Use the exact \(S,\mathcal W(A,B),X=Su+w,Y=Su-w\) of
[the four-exclusive construction](genuine-four-exclusive-open-pair.md),
where \(d=\mathcal P(X)=-\mathcal P(Y)\),
\(\mathcal P(Z)=Z_1^3+Z_2^3-Z_3^3-Z_4^3\).
Change only the fixed residue choices as follows.

* At \(7\), take \(u=3\bmod7\), \(A=(1,4)\), \(B=(1,0)\).
  This gives \(w=(3,6,2,4)\), \(X=(4,4,5,5)\) and
  \(Y=(5,6,1,4)\) modulo seven. With the indicated signed
  order for \(X\) and the reversed signs for \(Y\), all
  **eight** signed cubes are \(+1\bmod7\).
* The original first distinguished positive triple
  \((X_1,X_2,Y_1)\) can no longer use the old mod-seven
  noncube test. At the independent fixed prime \(13\) take
  \(u=1\), \(A=B=(1,1)\). This gives \(X=(5,1,10,7)\),
  \(Y=(0,1,9,8)\), and that positive triple has score
  \(9\bmod13\), not a cube. Both new residue calculations
  are verified by the exact certificate.
* Preserve the original mod-\(29\) secant certificate and
  the five growing \(p,q,s,q',s'\) prime contacts. Including
  the extra fixed prime just changes the fixed CRT constant
  in the progression pitches from \(203\) to \(13\cdot203\).
  The real cone and determinant restrictions on \(A\), the
  units and depth-one conditions at all five separate
  growing primes, and the exact gcd/signed comparisons
  can be imposed exactly as before. The prime \(u/p\) is
  still chosen in fixed progressions with unit residues;
  the additional choices are independent of the
  growing-prime lifts. Their allowed sieve intervals
  therefore retain the same powers of \(N\).

This supplies two true blocks at the same exact level
\(d\) satisfying the real separated and primitive
conditions, the exact score equality, unequal actual
resultants, two different open crossed axes per block,
and all stated public constraints. Neither block is
covered by a low-degree polynomial chart at a rational
parameter. The mod-\(29\) check is logically independent.

This is still one scale-flexible family of **pointwise**
witnesses, not an extremal high-energy input: the
construction is the same restricted linear Segre chart
and still has the \(O(P^2n^3)\) total actual count proved
in the underlying note. A generic paired mean may
well satisfy the desired fifth-power bound; it cannot be
replaced by a low-degree pointwise chart assertion.
