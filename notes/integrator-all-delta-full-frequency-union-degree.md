# Main integrator — all-delta full-frequency Gram has O(n) physical degree at the historical first-prime scale

**Status: PROVED cross-(delta) union degree and target-scale Schur bound in the historical (pasymp Masymp n^2) first-prime regime. This closes the cross-(delta) coherence obstruction of C01 checkpoint 12 and the rooted-row-fan alternative in the padded broad-(	au) route at that scale. The unrestricted scalar eighth remains OPEN because other positive/signed branches remain.**

C01 checkpoint
`checkpoints/c01-full-frequency-fixed-delta-scaled-gram.md`
proves absolute forward/reverse degree (108) for every **fixed**
crossed row difference
[
delta=g-h,
]
uniformly over all dual-hyperbola Mellin scalings.

Its remaining obstruction is explicitly the union over all (delta):
summing the fixed-(delta) (n^{-2}) bound over
(pasymp n^2) rows loses the full target power.

The union relation is much sparser than this absolute summation suggests.

For one fixed physical input state, the same (gamma,r,s) orthogonality
used by C01 forces every output state, across **all** (delta) and all
scalings, onto one pair-score/potential-product curve.  At
(pasymp M), that curve has only (O_P(n)) actual outputs.

With the genuine conditional-state atom cap (n^{-2}), Schur then gives the
missing (n^{-1}) directly.

---

## 1. C01's all-scaling equations before fixing delta

Use exactly C01's notation.

For
[
P(X)=aX^3+bX^2+cX+d,
qquad p>3,quad p
mid a,
]
put
[
phi(X)=3aX^2+2bX,
]
[
T(x,y)=P(x)+P(y),
qquad
Phi(x,y)=phi(x)+phi(y).
]

Fix one physical input conditional state
[
e=((x,y),(x',y'))
]
in original row (g), and define
[
U_0=(x,y'),
qquad
V_0=(y,x').
]

After the genuine shared (gamma,r,s) orthogonality, every physical output
state
[
e'=((u,v),(u',v'))
]
which is related to (e) for **some**
[
delta=g-h
]
and **some**
[
lambdainmathbf F_p^	imes
]
has alternate pairs
[
U_1=(u',v),
qquad
V_1=(v',u)
]
satisfying
[
oxed{
T(U_1)=T(V_1)=T(U_0)=T(V_0)=:C
}
	ag{1}
]
and
[
oxed{
Phi(U_1)Phi(V_1)
=
Phi(U_0)Phi(V_0)
=:K.
}
	ag{2}
]

Equations (1)--(2) are necessary for the union over all (delta,lambda).
The row equation
[
P(u)-P(v)=h
]
is no longer fixed; it is recovered from the output state itself.

Thus the all-(delta) forward degree is bounded by the number of actual
ordered pair-pairs ((U_1,V_1)) satisfying (1)--(2).

The map
[
(U_1,V_1)longleftrightarrow e'
]
is just a permutation of the four output roots, so it has multiplicity one.

---

## 2. Fixed pair-score and fixed potential have absolute residue fibre

The key elementary lemma is independent of the row decomposition.

Let
[
S=x+y,qquad Q=xy.
]

For one ordered pair,
[
Phi(x,y)
=
3a(S^2-2Q)+2bS.
	ag{3}
]

Fix residue values
[
T_0,L_0inmathbf F_p.
]

Equation
[
Phi(x,y)=L_0
]
gives
[
oxed{
Q=
rac{3aS^2+2bS-L_0}{6a}.
}
	ag{4}
]

Substitute (4) into
[
P(x)+P(y)=T_0.
]
Using
[
x^3+y^3=S^3-3QS,
qquad
x^2+y^2=S^2-2Q,
]
one obtains the cubic equation
[
oxed{
3a^2S^3
+6abS^2
+igl(4b^2-6ac-3aL_0igr)S
+igl(6aT_0-2bL_0-12adigr)
=0.
}
	ag{5}
]

Its leading coefficient is
[
3a^2
e0pmod p
]
on the good-prime chart.

Hence there are at most three values of (S).  For each (S), equation
(4) fixes (Q), and
[
X^2-SX+Q=0
]
has at most two ordered root positions.

Therefore
[
oxed{
#{(x,y)inmathbf F_p^2:
T(x,y)=T_0, Phi(x,y)=L_0}
le6.
}
	ag{6}
]

There is no exceptional potential value and no positive-dimensional
component.

---

## 3. At p asymptotic to M, one pair-score residue contains only O(n) actual pairs

Now return to the physical root set
[
Asubset[1,M]capmathbf Z,
qquad |A|=n.
]

Work in the historical first-prime band
[
oxed{
pasymp Masymp n^2.
}
	ag{7}
]

For one residue pair-score (T_0), choose the first actual root (xin A).
The congruence
[
P(y)equiv T_0-P(x)pmod p
]
has at most three residue roots (ymod p).

Because the physical interval has length (O(M)) and (pasymp M), each
residue class contains only (O_P(1)) possible physical integers.

Thus
[
oxed{
#{(x,y)in A^2:T(x,y)=T_0pmod p}
ll_P n.
}
	ag{8}
]

Likewise, (6) plus the (O(1)) physical lifts per residue gives
[
oxed{
#{(x,y)in A^2:
T(x,y)=T_0, Phi(x,y)=L_0pmod p}
ll_P1.
}
	ag{9}
]

Every role, exact-level, endpoint-disjoint, (	au), A02/B03/B09 or other
physical restriction only decreases these bounds.

---

## 4. All-delta forward degree is O(n)

Fix the input state, hence fixed (C,K) in (1)--(2).

### Case K nonzero

Choose (U_1).

By (8), there are only
[
O_P(n)
]
actual choices with
[
T(U_1)=C.
]

For every contributing choice,
[
L:=Phi(U_1)
e0,
]
because otherwise (2) cannot equal (K
e0).

Then (2) fixes
[
Phi(V_1)=K/L.
]

Together with
[
T(V_1)=C,
]
equation (9) leaves only (O_P(1)) choices for (V_1).

Hence
[
oxed{
deg^+_{m all	ext{-}delta}(e)
ll_P n.
}
	ag{10}
]

### Case K = 0

Equation (2) says
[
Phi(U_1)=0
quad	ext{or}quad
Phi(V_1)=0.
]

In the first subcase, (9) gives (O_P(1)) choices for (U_1), while
(8) gives (O_P(n)) choices for (V_1).

The second subcase is symmetric.

Therefore (10) also holds for (K=0).

No zero-potential exception is left.

---

## 5. Reverse degree is also O(n)

The equations (1)--(2) are symmetric in input and output after reversing the
Gram relation.

Equivalently, repeat the preceding count with (e') fixed.

Thus
[
oxed{
deg^-_{m all	ext{-}delta}
ll_P n.
}
	ag{11}
]

This is an actual physical degree bound for the union over all row
differences and all Mellin scalings.

It is much stronger than multiplying C01's fixed-(delta) bound (108)
by the number of possible (delta)'s.

---

## 6. Target-scale weighted Schur bound

C01's true conditional-state weight is
[
omega_e=rac1{n^2N_g}.
]

In particular
[
0<omega_ele n^{-2}.
	ag{12}
]

Let (K_{m all	ext{-}delta}) be any physical union kernel supported on
the full-frequency Gram relation, with arbitrary unit phases and with all
original state weights inserted symmetrically:
[
K(e,e')
=
1_{esim e'}u_{e,e'}sqrt{omega_eomega_{e'}},
qquad
|u_{e,e'}|le1.
	ag{13}
]

Using (10)--(12),
[
sup_esum_{e'}|K(e,e')|
ll_P
ncdot n^{-2}
=
O_P(n^{-1}).
	ag{14}
]

The same column bound follows from (11).

Schur's test gives
[
oxed{
|K_{m all	ext{-}delta}|_{2	o2}
ll_P n^{-1}.
}
	ag{15}
]

All exact-(	au), carry, endpoint, code or broad-shift restrictions are
subkernels and inherit (15).

---

## 7. Consequence for C01's live cross-delta obstruction

Checkpoint 12 ends with the statement that fixed-(delta) degree is paid,
but the aggregate over
[
deltainmathbf F_p
]
still needs an (n^{-1}) coherence gain.

Equation (15) supplies exactly that gain at the historical first-prime scale.

So in that regime the obstruction
[
oxed{
	ext{cross-}delta	ext{ coherence}
}
]
is closed by physical union sparsity; no Fourier large sieve in (delta)
is required.

The reason this does not contradict the old (pcdot n^{-2}asymp1)
absolute sum is that most fixed input states do not meet (O(1)) outputs
in every one of the (p) row differences.  Across **all** row differences
together they meet only (O(n)) physical output states.

---

## 8. Consequence for the padded broad-tau rooted-fan route

The A3 checkpoint
`notes/five-root-padded-broad-tau-rooted-row-fan.md`
defines
[
C_X
=
max_x
#{delta:exists y, (x,y)in E_delta^{(	au)}}
]
and similarly (C_Y).

Since every distinct (delta) requires at least one distinct physical
output state, (10)--(11) give
[
oxed{
C_X,C_Yll_P n.
}
	ag{16}
]

A3's weighted Schur inequality
[
|K_	au|
le
108n^{-2}sqrt{C_XC_Y}
]
therefore becomes
[
oxed{
|K_	au|
ll_P n^{-1}.
}
	ag{17}
]

Thus the purported superlinear rooted-row-fan alternative
[
C_Xge n^{1+sigma-o(1)}
]
cannot occur on this historical first-prime full-frequency carrier.

The broad-(	au) branch lands directly in A3's target-scale Hilbert
synthesis exit.

Together with A3's already-paid short-(	au) branch, this closes the
**row-pair synthesis obstruction of the padded composite route**.

It does not by itself assert that every scalar residual has been routed into
that padded branch.

---

## 9. Scope and prime-scale guardrail

The crucial estimate (8) used
[
pasymp M.
]

At a root-scale prime
[
pasymp n,qquad Masymp n^2,
]
one residue class can have (O(M/p)=O(n)) physical integer lifts, and the
same argument only gives an (O(n^2)) all-(delta) degree.

Therefore:

[
oxed{
	ext{do not transplant (15) to the root-scale first-prime cells.}
}
]

This theorem closes the historical large-first-prime cross-row synthesis
only.

**The unrestricted scalar eighth remains OPEN.**
