# A08: a generalized four-cube lift gives broad ordinary-defect support

Status: **PROVED stronger local obstruction.**

The previous A08 checkpoint produced linearly many generic first-prime active
rows with exact ((t,j,j'))-injectivity, but all records had one fixed
ordinary defect (h_-=j-j').  This note removes that last local
concentration.

The construction is a two-anchor extension of Choudhry's polynomial
four-cube identity.  It gives, for infinitely many usable first primes, a
single nonzero exact level carrying a positive-density set of parameter
rows for which

- all first-prime local generic quantities are nonzero;
- the active row residues are distinct after bounded-degree pruning;
- all root cube residues are globally injective after bounded-degree pruning;
- the exact ((t,j,j')) cells are distinct;
- and, crucially, the exact (h_-) values are all distinct.

Thus **broad ordinary-defect support plus exact gap-pair injectivity still
does not force a sublinear active-row count by local algebra alone.**
Any further gain must use genuinely global signed/cross-row coupling or the
critical ambient-density information.

## 1. Two-anchor identity

Let integers (A,B,C) satisfy
[
 C^2=A^2-B^2,
]
and put (S=A+B).  For an indeterminate (r), set
[
 m=-3r(Sr^3+C).
]
Then
[
egin{aligned}
X_1&=A-r^2m=A+3Sr^6+3Cr^3,\\
X_2&=B+r^2m=B-3Sr^6-3Cr^3,\\
X_3&=m+Cr=-3Sr^4-2Cr,\\
X_4&=-Cr.
end{aligned}
]
A direct expansion gives
[
oxed{X_1^3+X_2^3+X_3^3+X_4^3=A^3+B^3.}
	ag{1}
]
Indeed the error after subtracting (A^3+B^3) factors as
[
m{m^2+3[(A+B)r^4+Cr]m+3(B^2+C^2-A^2)r^2},
]
and the final term vanishes while the remaining quadratic has the root
(m=-3r(Sr^3+C)).

This extends the mechanism behind Choudhry's identity expressing (1) as
four cubes, but unlike the one-anchor specialization it leaves two
independent nonzero anchors.

## 2. Pythagorean anchors and a first prime

Take
[
A=k^2+1,qquad B=k^2-1,qquad C=2k,qquad S=2k^2.
]
Then (C^2=A^2-B^2), and
[
oxed{T:=A^3+B^3=2k^2(k^4+3).}
	ag{2}
]
Choose a prime (p>3) and (k
otequiv0pmod p) with
[
k^4equiv-3pmod p.
	ag{3}
]
Then (pmid T), while (A,B,C,S) are all nonzero modulo (p).

There are infinitely many such primes: by Schur's theorem the nonconstant
polynomial (X^4+3) has infinitely many prime divisors; for any large such
prime, reduce a witnessing integer root modulo (p).

Now put (r=-u).  For positive (u), define positive roots
[
egin{aligned}
x&=A+3Su^6-3Cu^3,\\
y&=-B+3Su^6-3Cu^3,\\
z&=3Su^4-2Cu,\\
w&=Cu.
end{aligned}
	ag{4}
]
For all sufficiently large (u) they are positive, and (1) becomes
[
oxed{x^3-y^3-z^3+w^3=T.}
	ag{5}
]

## 3. Exact gaps and broad ordinary defect

The two exact pair gaps are
[
oxed{j=x-y=S=2k^2,}
	ag{6}
]
[
oxed{j'=z-w=3Su^4-3Cu=6ku(ku^3-1).}
	ag{7}
]
Hence
[
oxed{h_-=j-j'=S-3Su^4+3Cu.}
	ag{8}
]
Unlike the previous quadratic checkpoint, (h_-) is a nonconstant quartic.
For (k,uge1),
[
rac{d}{du}h_-=-12Su^3+3C<0,
]
so distinct positive integer parameters give distinct exact ordinary
defects.

The exact cell ((T,j,j')) also determines (u) up to the bounded
quartic multiplicity, and on the positive lift used below (j') is strictly
increasing.  Thus the selected cells are pairwise distinct.

## 4. The local generic package deletes only (O(1)) residues

Let
[
q=x^2-y^2-z^2+w^2,
]
[
R=(x-y)(x-z)(w-y)(w-z),
]
[
Delta=j(z^2-w^2)-j'(x^2-y^2),
]
and
[
Omega=j(z^2+zw+w^2)-j'(x^2+xy+y^2).
]
Let
[
N_mu=(x+y)-(z+w),qquad E=h_-^2+3N_mu^2,
]
so (E=0) is the familiar exceptional secant condition, and let
[
g=x^3-y^3
]
be the active row residue.

Reduce coefficients modulo (k^4+3).  The resulting polynomials in (u)
have the following degrees and leading coefficients:
[
egin{array}{c|c|c}
	ext{quantity}&deg_u&	ext{leading coefficient}\\ hline
j'&4&6k^2\\
h_-&4&-6k^2\\
q&8&108\\
R&16&3888\\
Delta&10&432k^2\\
Omega&16&1944k^2\\
E&12&-1296\\
g&12&-648k^2.
end{array}
	ag{9}
]
For (p>3), every leading coefficient in (9) is nonzero modulo (p).
Therefore none of these is the zero polynomial on (mathbf F_p), and all
the local failures together delete only (O(1)) parameter residues.

The four root functions have degrees (6,6,4,1) with nonzero leading
coefficients modulo (p).  Their internal root/cube collisions likewise
remove only (O(1)) more residues.

## 5. Global cube-score injectivity and distinct rows cost only a constant factor

Start from the (p-O(1)) good residues.

For a fixed retained parameter (u), a conflict with another parameter
(v) through one root-cube value has the form
[
L_j(v)^3=L_i(u)^3,
]
where (L_j) has degree at most (6).  This is a nonzero polynomial in
(v) of degree at most (18).  Across the (16) ordered root-type pairs,
one vertex therefore has only (O(1)) cube-score conflicts.

Likewise
[
g(v)=g(u)
]
has at most (12) solutions because (g) is a nonconstant degree-(12)
polynomial.

Hence the combined conflict graph has bounded degree.  A greedy independent
set leaves
[
oxed{|mathcal U|ge c p}
	ag{10}
]
for an absolute (c>0), with simultaneously

- distinct active rows (g(u));
- globally distinct root cube residues modulo (p);
- all local generic quantities nonzero;
- pairwise distinct exact gap cells after positive integer lifting.

## 6. Positive integer lift and improved height bound

The earlier version used representatives \(u=p+\rho\), which is
unnecessarily expensive.

Instead restrict the parameter search from the start to the ordinary
positive integers
\[
1\le u\le L:=\lfloor c_0\sqrt p\rfloor
\]
for any fixed sufficiently large constant \(c_0\).
Every local bad condition in Section 4 is a nonzero bounded-degree
polynomial modulo \(p\), so it removes only \(O(1)\) values from this
interval.  The global cube-score / row conflict graph from Section 5 has
bounded degree on **every** subset of parameters.  Therefore a greedy
independent set still leaves
\[
\boxed{K\gg\sqrt p}
\tag{10'}
\]
positive integer parameters directly, with all the same modular genericity
and global injectivity conclusions.

For \(k\ge2\) and \(u\ge1\), all four roots in (4) are positive:
\[
y=6k^2u^6-6ku^3-(k^2-1)>0,
\qquad
z=2ku(3ku^3-2)>0,
\]
and the other two are immediate.  Since (8) is strictly decreasing on
positive integers, the selected records have pairwise distinct exact
\(h_-\)'s.

With
\[
n=4K\asymp\sqrt p,
\]
one has
\[
p\asymp n^2.
\]
Using only \(1\le k<p\) and \(u\ll\sqrt p\),
\[
x,y\ll k^2u^6+k u^3+k^2\ll p^5,
\qquad
z\ll k^2u^4+ku\ll p^4.
\]
Hence
\[
\boxed{M\ll p^5\asymp n^{10}.}
\tag{13}
\]

This improves the old \(p^8\) height bound by three powers of \(p\).
It is still far from the critical \(M\asymp n^2\) geometry, so the
strategic conclusion is unchanged: the remaining discriminator is
quantitative height/density, not another local genericity condition.

The explicit certificate below retains the older \(u=p+\rho\) lifts
only for reproducibility; it is not the asymptotically efficient lift.

## 7. Explicit certificate

Take
[
p=157,qquad k=5.
]
Then
[
k^4+3=628=4cdot157,qquad
(A,B,C,S)=(26,24,10,50),
]
and
[
T=26^3+24^3=31400=200cdot157.
]

Exact enumeration leaves (128) locally good residues.  A deterministic
bounded-degree greedy extraction keeps
[
hoin{62,73,8,77,5,7,90,49,3,51}.
]
After lifting (u=157+ho), these ten records give

- (40) distinct positive physical roots;
- (40) distinct nonzero cube residues modulo (157);
- ten distinct active rows
  [
  90,30,67,86,70,146,66,81,5,68;
  ]
- ten distinct exact (h_-) values;
- nonzero (j,j',h_-,q,R,Delta,Omega,E,g) modulo (157).

The largest physical root in the certificate is
[
34062221821482686.
]

Exact regression:
`experiments/a08_broad_defect_four_cube_lift.py`.

## 8. Consequence and next target

This refutes the surviving purely local strengthening:

> generic first-prime secants + exact gap-pair near-injectivity + broad
> ordinary-defect support should force (R_p(t)=o(n)).

It does not.

The strongest surviving replacement is now:

> **a sublinear active-row theorem must use genuinely global signed/cross-row
> coupling or the critical ambient-density/exponent budget; no combination
> of the currently tested local algebraic genericity, exact gap cells and
> broad (h_-) support is sufficient.**

The next A08 target is therefore quantitative rather than another local
genericity cut:

1. try to compress the degree/height of the construction toward the
   critical (Masymp n^2) regime; or
2. prove a height-vs-row-count rigidity showing why every such broad-defect
   polynomial lift is necessarily too sparse to enter the genuine high
   branch.
