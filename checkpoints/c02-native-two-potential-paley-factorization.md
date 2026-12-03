# C02 checkpoint — direct native two-potential Paley factorization gives the target fixed-(gamma,chi) norm

**Issue:** #23  
**Branch:** `research/c02-projected-fiber-energy`  
**Status:** PROVED fixed-frequency full-record operator bound for the genuine A03 character. Integration with the already-separated row/shared-root sectors remains to be audited. Scalar eighth not yet claimed closed.

The latest C01 reduction localizes every centered cross-row synthesis excess,
without power loss, to one genuine pair
[
(gamma,chi),
qquad
chi
e1,
]
and writes the native A03 row-pair coefficient as
[
rac1{sqrt{p(p-1)}}
sum_{q,q'}
sqrt{b_qb_{q'}},
e_p!igl(-gamma(C(q')-C(q))igr)
chi!igl((A(q')-A(q))(B(q')-B(q))igr),
	ag{1}
]
up to the harmless common Gauss scalar / the usual conversion between
coefficient and square-root-weighted forms.

Here, for one physical exact-(t) record (q),

- (C(q)) is the genuine outer pair-score coordinate whose difference is
  the native shift (	au);
- (A(q),B(q)) are A03's two quadratic pair potentials;
- the genuine conditional positive atom is
  [
  oxed{
  b_q=rac1{n^2N_{g(q)}}.
  }
  	ag{2}
  ]

A03's exact identity is
[
W_square(q,q')
=
-(A(q')-A(q))(B(q')-B(q)).
	ag{3}
]

The key observation is that (1) has an **exact vertex-code factorization**
which does not use either of the invalid B09 gauge identifications.

Define an analysis map from physical records directly to their existing
two-potential residue code:
[
oxed{
(mathcal R_gamma f)(a,b)
=
sum_{substack{q:\
A(q)=a, B(q)=b}}
sqrt{b_q},
e_p(-gamma C(q)),f(q).
}
	ag{4}
]

Then the middle operator on (ell^2(mathbf F_p^2)) is simply the
normalized two-dimensional Paley difference kernel
[
oxed{
mathcal K_chi((a,b),(a',b'))
=
rac{
chi(a'-a)chi(b'-b)
}{
sqrt{p(p-1)}
},
}
	ag{5}
]
with the standard convention (chi(0)=0).

Thus the genuine fixed-((gamma,chi)) square-root weighted operator is
exactly
[
oxed{
mathcal T_{gamma,chi}
=
mathcal R_gamma^*
mathcal K_chi
mathcal R_gamma,
}
	ag{6}
]
up to one global unit (chi(-1)), which does not affect the norm.

The two factors can be bounded separately and both bounds are sharp in the
correct scale.

---

## 1. The normalized two-potential character kernel has norm O(1)

Let
[
L_chi(a,a')=chi(a'-a)
]
on (ell^2(mathbf F_p)).

The additive characters diagonalize (L_chi).  For the zero additive
frequency,
[
sum_xchi(x)=0
]
because (chi
e1).  For every nonzero additive frequency the eigenvalue
is a Gauss sum of modulus
[
sqrt p.
]

Therefore
[
oxed{
|L_chi|_{2	o2}=sqrt p.
}
	ag{7}
]

Equation (5) is
[
mathcal K_chi
=
rac{
L_chiotimes L_chi
}{
sqrt{p(p-1)}
}.
]
Hence
[
oxed{
|mathcal K_chi|_{2	o2}
=
rac p{sqrt{p(p-1)}}
=
sqrt{rac p{p-1}}
lesqrt2.
}
	ag{8}
]

No Kloosterman loss appears: after the genuine multiplicative character has
already been selected, the product
[
chi((A'-A)(B'-B))
]
is exactly separable into the two one-dimensional Paley transforms.

This is the native A03 character itself, not the opposite-first-phase or
quotient-holonomy surrogate ruled out by the recent typing no-go results.

---

## 2. The analysis norm is exactly the largest two-potential bucket mass

Every physical record (q) appears in exactly one output cell
[
(A(q),B(q)).
]
Therefore
[
mathcal R_gammamathcal R_gamma^*
]
is diagonal in the ((a,b)) coordinate, and its diagonal entry is
[
sum_{substack{q:\A(q)=a, B(q)=b}}b_q.
]

The vertex phase (e_p(-gamma C(q))) has modulus one and disappears from
this norm calculation.

Thus
[
oxed{
|mathcal R_gamma|_{2	o2}^2
=
max_{a,b}
sum_{substack{q:\A(q)=a, B(q)=b}}b_q.
}
	ag{9}
]

So there is no hidden Schur estimate here: (9) is exact.

It remains only to bound one physical fixed-((A,B)) bucket at the
already-fixed exact nonzero scalar level (t).

---

## 3. Fixed A and exact t leave only n^{1+o(1)} physical records globally

Use the depressed/affinely normalized cubic only to simplify notation; the
argument is invariant under the fixed affine change.

For a record
[
q=(x,y,z,w)
]
in A03's (+--+) orientation, write the outer and inner pair vertices
[
U=(x,w),
qquad
V=(y,z),
]
with exact pair scores
[
T(U)=P(x)+P(w),
qquad
T(V)=P(y)+P(z),
]
so
[
oxed{
T(U)-T(V)=t.
}
	ag{10}
]

The outer quadratic potential is
[
A(q)=phi(x)+phi(w),
qquad
phi(u)=3au^2+2bu.
	ag{11}
]

Fix one residue value
[
A(q)=a_0pmod p.
]

For each physical first root (x), equation
[
phi(w)equiv a_0-phi(x)pmod p
	ag{12}
]
is a genuine quadratic congruence in (w).  On the retained first-prime
root core every residue branch has only (M^{o(1)}) physical lifts.
Therefore
[
oxed{
#{U:A(U)=a_0}
le
M^{o(1)}n.
}
	ag{13}
]

Now fix such an outer pair (U).  Equation (10) fixes the **exact integer**
inner pair score
[
T(V)=T(U)-t.
	ag{14}
]

The binary cubic pair-score divisor theorem gives only (M^{o(1)}) physical
inner pairs for every ordinary nonexceptional score value.

There can be one exceptional high-multiplicity pair-score value.  If
(14) is exceptional, then the outer score
[
T(U)=t+T_{m exc}
]
is one fixed **different** exact value because (t
e0).
The fixed outer score then has only (M^{o(1)}) outer pairs, while the
exceptional inner score has at most (O(n)) physical pairs by fixing one
root and solving the cubic for the other.

Thus the exceptional alternative also contributes only
[
M^{o(1)}n
]
records.

Combining both cases,
[
oxed{
#{q:
	ext{exact level }t
e0, A(q)=a_0}
le
M^{o(1)}n.
}
	ag{15}
]

Adding the condition
[
B(q)=b_0
]
can only decrease the fibre:
[
oxed{
#{q:
t	ext{ fixed nonzero},(A(q),B(q))=(a_0,b_0)}
le
M^{o(1)}n.
}
	ag{16}
]

This bound is global across **all original score rows**.

---

## 4. Insert the genuine reciprocal-row atom

By (2),
[
b_q=rac1{n^2N_{g(q)}}
le
rac1{n^2}.
]

Therefore (16) gives, uniformly in ((a_0,b_0)),
[
oxed{
sum_{substack{q:\
(A(q),B(q))=(a_0,b_0)}}
b_q
le
n^{-1+o(1)}.
}
	ag{17}
]

Using (9),
[
oxed{
|mathcal R_gamma|_{2	o2}^2
le
n^{-1+o(1)}.
}
	ag{18}
]

Equivalently,
[
|mathcal R_gamma|
le
n^{-1/2+o(1)}.
]

No row-pair direct sum is used.  The original (1/N_g) is inside the
physical atom before rows are combined.

---

## 5. Fixed-(gamma,chi) operator bound

Combining (6), (8), and (18),
[
egin{aligned}
|mathcal T_{gamma,chi}|
&le
|mathcal R_gamma|^2
|mathcal K_chi|\
&le
oxed{
n^{-1+o(1)}.
}
end{aligned}
	ag{19}
]

This holds for every
[
gammainmathbf F_p
]
and every genuine nonprincipal
[
chi
e1.
]

Equation (19) is exactly the operator scale identified in the earlier A01
row-covariance ledger as the missing per-prime variance saving.

It also explains why the recent fixed-((gamma,chi)) localization is so
useful: after those two already-physical transforms, the native
difference-state kernel no longer requires a vertex-to-difference direct
sum.  It is a bounded Paley tensor between the two **vertex-attached**
potential codes (A,B).

---

## 6. Relation to C05's row-to-cofactor route

This factorization does not contradict the C05 cofactor Bessel program.

C05 transfers rows to
[
(P,lambda_{m cof})
]
because that coordinate is well adapted to B09's quotient phase.

For the native A03 character, however, the more direct vertex labels are
already
[
(A,B),
]
and
[
W_square=-Delta A,Delta B
]
by definition.

The invalid recent shortcuts attempted to identify the A03 character with
a product of B09 phases.  Equation (6) does nothing of the sort: it keeps
the actual A03 argument itself and therefore bypasses that typing issue.

---

## 7. Mandatory integration audit before claiming scalar closure

Equation (19) is a theorem for the **full fixed-level native A03
square-root operator** at one ((gamma,chi
e1)).

The current endpoint-disjoint scalar residual is obtained after deleting
sectors such as:

- same-original-row terms;
- shared physical roots;
- zero/undefined phase charts;
- other already-paid degeneracies.

An arbitrary entrywise deletion of a signed Paley matrix is not
norm-decreasing.  Therefore one must not simply say that (19)
automatically holds after every physical mask.

The safe integration route is instead to reconstruct the desired residual
as
[
	ext{full native operator}
-
	ext{already-paid complementary sectors},
]
and use the existing target-scale estimates for those complementary sectors.

In particular:

1. the principal character is already paid by A01's exact rank-one
   subtraction;
2. shared-root sectors are already paid at (O(n^{-1+o(1)}));
3. same-row / fixed-row nonzero centered-residue sectors have the A03
   constant-Sidon/Kloosterman bounds;
4. zero (W_square) is absent from nonprincipal multiplicative characters
   under the convention (chi(0)=0).

If the original scalar decomposition indeed differs from the full operator
only by those existing paid sectors, then (19) closes the cross-row
synthesis.  That proof-order ledger should be checked explicitly before
changing the global scalar status.

---

## 8. Successor

Audit the exact A01/A03 scalar decomposition at fixed ((p,t)) against
(6):

- verify that all endpoint-disjoint/nonzero-(W) desired terms are obtained
  from the full native operator by subtracting only sectors already on paid
  ledgers;
- verify the common normalization of the fixed-((gamma,chi)) transform,
  including the outer (n^{-4}) convention if it has not already been
  absorbed into (b_q);
- then sum/Parseval back over ((gamma,chi
e1)).

If this audit passes, the cross-row beta-zero / centered-variance placement
problem is closed without B09 phase identification, a second character, or
another joint-label fibre theorem.

No global STATUS/HANDOFF edit is made.
