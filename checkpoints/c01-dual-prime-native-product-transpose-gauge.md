# C01 checkpoint — after CRT transposition, the original p-native Fourier state becomes a vertex gauge on the q-record pair

**Status: PROVED exact two-prime recoupling no-go. The independent native primes do not give two independent A03 character savings on the same zero-curl rectangle. Scalar eighth remains OPEN.**

Use one physical \(2\times2\) CRT rectangle of true binary pairs
\[
U_{00},U_{01},U_{10},U_{11}.
\]
Write their exact A01 pair potentials as
\[
\phi_{00},\phi_{01},\phi_{10},\phi_{11}.
\]

The score rows are the two \(p\)-rows and the score columns are the two
\(q\)-columns.

There are two honest same-level record pairings of the same four binary
vertices:

### Horizontal p-pairing
\[
H_0=(U_{00},U_{01}),
\qquad
H_1=(U_{10},U_{11}).
\]
Their common exact level is the horizontal score increment \(t\), with
\[
p\mid t.
\]

### Vertical q-pairing
\[
V_0=(U_{00},U_{10}),
\qquad
V_1=(U_{01},U_{11}).
\]
On a zero-curl rectangle their common exact level is the vertical increment
\(h\), with
\[
q\mid h.
\]

Now compare the genuine A03 native product labels.

For the vertical q-record pair,
\[
\boxed{
W_q
=
-(\phi_{01}-\phi_{00})
 (\phi_{11}-\phi_{10}).
}
\tag{1}
\]

For the horizontal p-record pair,
\[
\boxed{
W_p
=
-(\phi_{10}-\phi_{00})
 (\phi_{11}-\phi_{01}).
}
\tag{2}
\]

But in the vertical-record state, define the internal potential gaps
\[
G_0=\phi_{10}-\phi_{00},
\qquad
G_1=\phi_{11}-\phi_{01}.
\tag{3}
\]
Then
\[
\boxed{
W_p=-G_0G_1.
}
\tag{4}
\]

Thus the entire p-native multiplicative character becomes **vertex
separable** after the q-transpose:
\[
\boxed{
\chi_p(W_p)
=
\chi_p(-1)\,
\chi_p(G_0)\,
\chi_p(G_1).
}
\tag{5}
\]

It is only a diagonal source/target unitary gauge on the pair
\((V_0,V_1)\).  It gives no operator-norm cancellation across q-records.

The p-native additive score difference is equally harmless after the row
pair is fixed.  The two horizontal records live on fixed p-score planes,
so
\[
\boxed{
C(H_1)-C(H_0)
\equiv h
\pmod p
}
\tag{6}
\]
is fixed for the entire chosen p-row pair.  Hence
\[
e_p(\gamma(C(H_1)-C(H_0)))
\]
is one global scalar.

Therefore the full existing p-native Fourier multiplier
\[
e_p(\gamma\,\Delta C_p)\chi_p(W_p)
\]
does **not** provide an independent pairwise oscillation after the genuine
q-transposition.

The only nonseparable native product left on the q-record comparison is
the genuine q-side product \(W_q\) in (1).

This proves a precise two-prime no-go:

\[
\boxed{
\text{independent }p\mid t,\ q\mid h
\ \not\Rightarrow\
\text{two independent A03 character gains on one rectangle}.
}
\tag{7}
\]

A second-prime closure must use information other than simply applying the
p-native character theorem again after transposition.

---

## 1. Exact three-product Plücker identity

For completeness define the diagonal potential product
\[
\boxed{
W_\times
=
-(\phi_{11}-\phi_{00})
 (\phi_{10}-\phi_{01}).
}
\tag{8}
\]

Put
\[
a=\phi_{00},\quad
b=\phi_{01},\quad
c=\phi_{10},\quad
d=\phi_{11}.
\]

Then
\[
W_p=-(c-a)(d-b),
\]
\[
W_q=-(b-a)(d-c),
\]
\[
W_\times=-(d-a)(c-b).
\]

A direct expansion gives
\[
\boxed{
W_p-W_q=W_\times.
}
\tag{9}
\]

This is an exact algebraic identity over the integer potential ring and
hence after reduction modulo either native prime.

It is a useful consistency relation, but it does not turn the two
different finite-field characters into one common character: \(W_p\) is
read modulo \(p\), while \(W_q\) is read modulo \(q\).

---

## 2. The p-character is a genuine vertex gauge

Let the vertical q-record state be written
\[
V_j=(C_j,A_j,B_j),
\]
with
\[
A_0=\phi_{00},\quad B_0=\phi_{10},
\]
\[
A_1=\phi_{01},\quad B_1=\phi_{11}.
\]

Then
\[
G_j=B_j-A_j.
\tag{10}
\]

Equation (4) becomes
\[
W_p=-G_0G_1.
\]

On the live nonzero branch \(G_0G_1\ne0\), define the diagonal vertex unit
\[
u_p(V)=\chi_p(G(V)).
\]
Then
\[
\chi_p(W_p)
=
\chi_p(-1)\,
u_p(V_0)u_p(V_1).
\tag{11}
\]

For any matrix kernel \(K(V_0,V_1)\),
multiplying by (11) is left/right diagonal unitary conjugation (up to the
global scalar \(\chi_p(-1)\)).  Consequently
\[
\boxed{
\|\chi_p(W_p)K\|_{2\to2}
=
\|K\|_{2\to2}.
}
\tag{12}
\]

No spectral saving is possible from this factor alone.

The zero \(G_j\) lanes are the native product-zero axes and must be handled
by their existing paid/degenerate branches; they do not create a new
nonprincipal gain.

---

## 3. The p-additive phase is constant on the transposed row pair

The exact score rectangle is
\[
\begin{array}{c|cc}
&j=0&j=1\\\hline
i=0&s_{00}&s_{01}\\
i=1&s_{10}&s_{11}.
\end{array}
\]

Horizontal records have scores on the two fixed p-rows.  Their A01
three-code score coordinates therefore differ by the fixed row residue
\[
i_1-i_0\equiv h\pmod p.
\]

Thus for one fixed p-row pair
\[
e_p(\gamma\Delta C_p)
=
e_p(\gamma h)
\tag{13}
\]
is independent of the q-columns.

It can be pulled out of every vertical-record pair sum.

Combining (11) and (13), the full p-native
\((\gamma,\chi_p)\) multiplier is a constant times a product of one
source unit and one target unit.

---

## 4. The q-native product remains genuinely pairwise

In the same vertical coordinates,
\[
\boxed{
W_q
=
-(A_1-A_0)(B_1-B_0).
}
\tag{14}
\]

This is exactly the A03 split-product variable of the transposed q-record
system.

Unlike \(W_p\), it does not factor into a function of \(V_0\) times a
function of \(V_1\) on a generic physical carrier.

So the q-native character is the only one of the two native product
characters which can furnish genuine pairwise oscillation in this proof
order.

This matches the projection-order audit: applying the q four-state theorem
is legitimate, but its grouped \(\ell^2\) upper still does not control the
positive linear \(\ell^1\) scalar mass.

Trying to append the p character cannot repair that mismatch, because
(12) shows it is only a gauge.

---

## 5. Relation to the diagonal pairing

The diagonal score increments are
\[
s_{00}-s_{11}=t+h,
\qquad
s_{01}-s_{10}=h-t.
\]

By construction
\[
p\nmid h,\qquad q\nmid t,
\]
so neither native prime generally divides these diagonal levels.

Therefore \(W_\times\) in (8) is a real algebraic third product, but it
does not automatically come with a third native first-prime Fourier
operator.

Equation (9) should be used only as a deterministic algebraic relation
unless a separate physical spectral placement is proved.

---

## 6. Consequence for the dual-prime route

The dual-prime source remains valuable:

- p and q are genuine independent divisors on perpendicular exact score
  increments;
- the CRT lift gives a true integer-curl Schatten operator;
- the q-transpose gives a true same-level q-record family.

But after transposition the old p-native signed state has already become
vertex-separable.

Hence the next closing theorem cannot be

> apply the p nonprincipal character saving and the q nonprincipal
> character saving independently and multiply the gains.

That double-refund is algebraically false in this state space.

Valid successors must introduce a nonseparable physical coordinate which
survives the transpose, for example:

1. a literal graph/return voltage already placed before scalarization;
2. an arithmetic bound for the positive broad q-native difference code;
3. a genuinely joint p/q integer-lift theorem, rather than two separate
   character bounds.

No global STATUS.md or HANDOFF.md edit is made.
