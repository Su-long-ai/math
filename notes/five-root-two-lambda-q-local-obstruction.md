# Two-lambda strip carrier survives all q-local low-doubling tests

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** finite-field / CRT-local obstruction.  A polynomial-size, globally root-private, low-doubling synchronized q-strip can carry two fixed crossed-chord lambda values on a fixed translation.  Therefore the residual in \`five-root-high-center-two-lambda-carrier.md\` cannot be eliminated using only q-local root privacy, q-score columns, modular exact-level zero, or score-column low doubling.  Any successful closure must genuinely use the characteristic-zero exact level / lift carry, the independent p-side with integer provenance, or the full two-port correspondence.  This is not an integer eighth-moment counterexample.

## 1. Pure-cubic fixed-lambda conic has linear size

Take
\[
P(X)=X^3
\]
over a prime
\[
q\equiv2\pmod3.
\]
Cubing is a bijection on \(\mathbf F_q\).

For a crossed chord
\[
d=(a,v),\qquad a\ne v,
\]
the one-chord invariant is
\[
\lambda(d)
=
\frac{a^2+av+v^2}{a-v}.
\]

Fix any nonzero
\[
L\in\mathbf F_q^\times.
\]
The equation
\[
a^2+av+v^2=L(a-v)
\tag{1}
\]
has \(q-1+O(1)\) nonzero-gap points.

Indeed take the line
\[
v=ma.
\]
Then
\[
a^2(1+m+m^2)=La(1-m).
\]
Because \(q\equiv2\pmod3\), the polynomial
\[
1+m+m^2
\]
has no root in \(\mathbf F_q\): a root would be a nontrivial cube root of
unity.

For every
\[
m\ne1
\]
we therefore obtain
\[
\boxed{
a=
\frac{L(1-m)}{1+m+m^2},
\qquad
v=ma,
}
\tag{2}
\]
and \(a\ne v\).

Thus one fixed lambda value leaves a full one-dimensional q-local chord
family.  This is the sharp reason the q-lambda five-root terminal needs one
actual target endpoint: lambda alone does not determine a chord.

## 2. Every score column supports the fixed-lambda chord

Fix one q-score column
\[
s\in\mathbf F_q.
\]

Given any chord \((a,v)\) from (2), define
\[
b^3=s-a^3,
\qquad
c^3=s-v^3.
\tag{3}
\]
Cubing is bijective, so \(b,c\) are uniquely determined.

Then
\[
a^3+b^3=s,
\qquad
v^3+c^3=s.
\tag{4}
\]

Therefore
\[
R=(a,b;\,v,c)
\]
is a genuine q-local four-root record of modular exact level zero:
\[
P(a)+P(b)-P(v)-P(c)=0\pmod q.
\tag{5}
\]

For all but \(O(1)\) parameters \(m\), its four roots are distinct.
Indeed each equality among
\[
a,b,v,c
\]
becomes a bounded-degree equation in \(m\).

Consequently every q-score column contains \(\gg q\) distinct local records
whose chosen crossed chord has the same prescribed lambda value.

## 3. A root-private low-doubling fixed-lambda book

Choose a score-column set
\[
S=\{s_0+1,\ldots,s_0+K\}\subset\mathbf F_q
\]
with
\[
K\le c q
\]
for a sufficiently small absolute \(c>0\), avoiding wraparound.

Then
\[
\boxed{
|S-S|\le2K-1.
}
\tag{6}
\]

We greedily choose one record from §2 in every column of \(S\), demanding
that all physical q-root residues used by different records are disjoint.

At any stage \(t<K\), only \(4t\) residues are forbidden.

For one forbidden residue \(r_0\):

- \(a(m)=r_0\) is a bounded-degree equation in \(m\);
- \(v(m)=r_0\) is bounded-degree;
- \(b(m)=r_0\) fixes \(a(m)^3=s-r_0^3\), hence again gives boundedly many
  \(m\);
- \(c(m)=r_0\) is identical with \(v(m)^3=s-r_0^3\).

Thus one used root excludes only \(O(1)\) parameters \(m\).  The total
number excluded is \(O(t)\).

Since each column has \(q-O(1)\) admissible parameters, the greedy selection
continues for
\[
K\le c q.
\]

Hence there is a root-private book
\[
\mathcal B_L
\]
of linear size with

- distinct q-score columns;
- score-column difference set \(O(K)\);
- modular exact level zero;
- one fixed crossed-chord lambda \(L\).

This already shows that root privacy plus low score doubling does not
compress a lambda fibre.

## 4. Two fixed lambdas on one translated strip

Now fix

- two nonzero values
  \[
  L_0,L_1\in\mathbf F_q^\times;
  \]
- one nonzero score-column translation
  \[
  u\in\mathbf F_q.
  \]

Take \(S\) as above with \(S\cap(S+u)=\varnothing\).

For every \(s\in S\), choose

1. a record \(R_s\) in q-score column \(s\) whose crossed chord has
   \[
   \lambda=L_0;
   \]
2. a record \(R'_s\) in q-score column \(s+u\) whose crossed chord has
   \[
   \lambda=L_1.
   \]

Apply the same greedy root-privacy argument simultaneously to the eight
roots in
\[
R_s\cup R'_s.
\]
Each already-used root excludes only \(O(1)\) choices of each conic
parameter.  Thus for
\[
K\le c' q
\]
one obtains
\[
\boxed{
\{(R_s,R'_s):s\in S\}
}
\tag{7}
\]
with all physical q-root residues globally disjoint.

Every pair has

\[
\text{q-score}(R'_s)-\text{q-score}(R_s)=u,
\]
and
\[
\boxed{
\lambda(d_{R_s})=L_0,
\qquad
\lambda(d_{R'_s})=L_1.
}
\tag{8}
\]

The base-column set \(S\) remains an interval and therefore has optimal
linear difference-set size.

Thus the exact q-local analogue of the two-lambda carrier from
\`five-root-high-center-two-lambda-carrier.md\` can have linear size.

## 5. Finite regression

The exact finite regression
\[
\texttt{experiments/five_root_two_lambda_q_local_obstruction.py}
\]
takes
\[
q=101,\qquad
L_0=3,\qquad
L_1=7,\qquad
u=30.
\]

It checks:

- each fixed-lambda conic has \(q-1=100\) nonzero-gap points;
- cubing gives unique upper/lower companions in every score column;
- seven translated base pairs can be chosen with all \(56\) q-root residues
  distinct;
- the seven base columns form an interval with difference-set size \(13\).

The finite size is only a regression of the exact formulas; the greedy
argument in §§3--4 is asymptotic.

## 6. Independent p-score rows can be added modularly

The obstruction is not specific to forgetting the first prime.

Take another prime
\[
p\equiv2\pmod3
\]
of comparable size and fix two pair-score rows
\[
i_+,\ i_-\in\mathbf F_p.
\]

For each q-local record, independently choose p-residues
\[
(\alpha,\beta;\gamma,\delta)
\]
with
\[
\alpha^3+\beta^3=i_+,
\qquad
\gamma^3+\delta^3=i_-.
\]
Cubing is again bijective, so after choosing \(\alpha,\gamma\), the
companions are unique.

The same greedy bounded-exclusion argument gives globally p-root-private
choices for \(K\le c p\).

CRT then combines the p- and q-residues of every physical root into one
residue modulo \(pq\).

Thus one may simultaneously realize:

- fixed p pair-score rows;
- varying low-doubling q-score columns;
- global p/q root privacy;
- two fixed q-lambda values on a translated q-strip.

This still does **not** impose one common characteristic-zero exact level
or one fixed exact integer score translation after choosing the integer CRT
representatives.

That missing integer datum is exactly the point.

## 7. What this rules out

No proof can eliminate the two-lambda carrier using only the following
ingredients:

1. q-root injectivity;
2. q-score-column injectivity;
3. a fixed modular exact level \(0\pmod q\);
4. low doubling of the q-score columns;
5. two fixed lambda values on one fixed q-column translation;
6. even fixed modular p pair-score rows and p/q root privacy after CRT.

All of these coexist on polynomial/linear-size local models.

Therefore the next supplier theorem must use information absent from the
model:

\[
\boxed{
\text{characteristic-zero exact level / exact lift carry}
}
\]
or
\[
\boxed{
\text{a genuinely independent second-port/full-correspondence constraint}.
}
\]

In particular one must not reinterpret the low-doubling q-column set as an
integer small-doubling theorem for the exact score lifts without paying the
carry coordinate.

## 8. Updated high-center P0

After the center-reuse compression and this obstruction, the high-center
residual is now sharply typed:

> a large root-private synchronized strip with fixed exact integer level
> \(h\), fixed canonical exact translation \(U\), and fixed two-lambda
> q-labels.

The q-local geometry is insufficient.  The live problem is whether the
**exact lift coordinate** in the canonical
\[
(\rho,L)
\]
low-doubling state, or the second physical port in the full B04
correspondence, cuts this local model down.

A future argument which never uses those data cannot close the residual.
