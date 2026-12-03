# C01 checkpoint — CP90 rank-drop alignment ledger: port diagonals are real but root-private; gap/reflection loci are not components

**Status: PROVED one universal rank-drop family + universal noncomponent certificates for the main alignment suspects. Scalar eighth remains OPEN on the residual bounded-degree determinant locus.**

The current P0 is no longer generic source recovery.  CP90 and C08's
four-fixed-edge theorem give rank six on a Zariski-open set; the only
remaining local algebraic issue is concentration on the bounded-degree
rank-drop / denominator locus.

This checkpoint removes the most obvious alignment ambiguity.

For the CP90 six-scalar map
[
Phi_4=
left(
T,,
Delta Z_L,Delta Q_L,,
Delta Z_R,Delta Q_R,,
Z_{L,1}+Z_{R,1}
ight)
]
in local center coordinates
[
(X,j_1,j_2,Y,ell_1,ell_2),
]
the following hold.

1. If one complete source port chord is identical in the two centers,
   then (dPhi_4) has a nonzero tangent kernel.  Thus the left and right
   port diagonals are genuine universal rank-drop loci.

2. Those loci are physically impossible on the root-private synchronized
   book except for the identical-center/repeated-root sectors which were
   already deleted.

3. The larger-looking loci
   - left same gap (j_1=ell_1);
   - right same gap (j_2=ell_2);
   - left reversed chord;
   - right reversed chord;
   - both same gaps;
   
   are **not** universal rank-drop components for any rational depressed
   cubic parameter (kappa).  Exact (mathbf Q(kappa)) certificates
   prove this uniformly.

So ordinary gap alignment / reflection must not be charged wholesale as an
exceptional carrier.  The actual residual determinant-zero set is strictly
smaller.

---

## 1. Left port diagonal has an explicit tangent kernel

The first source ports are
[
c_1(r)=(X,X-j_1),qquad
c_1(r')=(Y,Y-ell_1).
]

Assume
[
oxed{
Y=X,qquad ell_1=j_1.
}
	ag{1}
]

Then the two source chords are literally the same chord.

For every fixed physical target (d), the genuine relative one-port label
is the group quotient
[
L_f(d)
=
F_d(c_1(r'))F_d(c_1(r))^{-1},
]
where (F_d(c)=(zeta(c,d),	heta(c,d))).

On (1),
[
L_f(d)=e_G
]
for every target.

Consider the nonzero tangent vector
[
oxed{
v_L=partial_{j_1}+partial_{ell_1}.
}
	ag{2}
]

It moves the common source chord identically on the two center sides while
leaving all other local variables fixed.

Because a relative quotient of two identical moving inputs is constant to
first order,
[
dL_f(d)(v_L)=0
]
for every fixed target (d).

Therefore
[
d(Delta Z_L)(v_L)=
d(Delta Q_L)(v_L)=0.
	ag{3}
]

The right-port relative labels do not depend on (j_1,ell_1), so
[
d(Delta Z_R)(v_L)=
d(Delta Q_R)(v_L)=0.
	ag{4}
]

For the exact center translation
[
T
=
S(r')-S(r),
]
the first-port score contributions are
[
P_kappa(Y-ell_1)-P_kappa(X-j_1).
]
On (1), simultaneous variation of (j_1,ell_1) cancels exactly, while the
second-port score terms are untouched. Hence
[
dT(v_L)=0.
	ag{5}
]

Finally
[
Z_{L,1}+Z_{R,1}
]
has zero left contribution along (v_L), and the right term is independent
of (j_1,ell_1). Thus
[
d(Z_{L,1}+Z_{R,1})(v_L)=0.
	ag{6}
]

Equations (3)--(6) give
[
oxed{
dPhi_4(v_L)=0.
}
	ag{7}
]

So the full (6	imes6) Jacobian has rank at most five on the left port
diagonal.

No target specialization or value of (kappa) is used.

---

## 2. Right port diagonal is symmetric

If
[
oxed{
Y=X,qquad ell_2=j_2,
}
	ag{8}
]
then
[
v_R=partial_{j_2}+partial_{ell_2}
]
is killed by every output differential for the same reason.

Hence the right complete-port diagonal is also a universal rank-drop locus.

The identical-center locus is contained in the intersection of the two
port diagonals.

---

## 3. The genuine port diagonals are physically already paid

A complete port chord equality means the two partner center records share
the two physical roots of that chord, in the same prescribed roles.

The synchronized CRT books used in the terminal inverse are globally
root-private after the standard constant-colouring cleanup.

Thus two distinct center leaves in the retained partner family cannot lie
on either complete-port diagonal.

The identical-center case is also excluded because the partner matching
uses distinct center records / nonzero translation.

Therefore the two universal rank-drop components identified above carry no
power-scale physical mass on the live P0 branch.

They may be placed on the already-paid repeated-root/shared-root ledger.

---

## 4. Same gap alone is not a rank-drop component

It is tempting to enlarge (1) to merely
[
j_1=ell_1,
]
or symmetrically
[
j_2=ell_2.
]

That is false.

The exact regression
[
	exttt{experiments/c01_cp90_alignment_noncomponent_certificates.py}
]
keeps (kappa) symbolic and, on each candidate locus, computes the CP90
Jacobian determinant
[
mathfrak D_i(kappa)
=
N_i(kappa)/D_i(kappa)
]
at three explicit rational source points.

Define the bad-parameter polynomial
[
B_i(kappa)=N_i(kappa)D_i(kappa).
]

A rational (kappa) is bad for one witness only if that witness either
hits a pole or has zero determinant.

For the left same-gap locus, the three exact witnesses give
[
deg(N_i,D_i,B_i)
=
(24,23,47)
]
for all three, and
[
oxed{
gcd(B_1,B_2,B_3)=1.
}
	ag{9}
]

Hence for every rational (kappa), at least one left-same-gap point is
defined and rank six.

The same holds on the right same-gap locus; its three bad polynomials also
have constant gcd.

Thus neither whole same-gap hypersurface is contained in the CP90 rank-drop
set for any rational cubic.

---

## 5. Reversed chords are not universal rank-drop components

Apply the same exact certificate to the left reversed-chord locus
[
(Y,Y-ell_1)=(X-j_1,X),
]
equivalently
[
Y=X-j_1,qquad ell_1=-j_1.
	ag{10}
]

Three symbolic-(kappa) witnesses have determinant numerator/denominator
degrees
[
(25,24), (25,24), (25,24),
]
and again
[
oxed{
gcd(B_1,B_2,B_3)=1.
}
	ag{11}
]

So for every rational (kappa), the left reversed-chord locus contains a
defined rank-six point.

The right reversed-chord locus has the same conclusion, with certificate
degrees
[
(25,24), (25,24), (24,23)
]
and bad-polynomial gcd one.

Therefore reversal by itself is not a CP90 rank-drop component.

---

## 6. Even simultaneous equality of the two gaps is not a component

On
[
j_1=ell_1,qquad j_2=ell_2
	ag{12}
]
with different centers (X
e Y), the determinant is also generically
nonzero.

Three exact witnesses have bad-polynomial degrees
[
49, 45, 49
]
and
[
oxed{
gcd(B_1,B_2,B_3)=1.
}
	ag{13}
]

Thus for every rational (kappa), the both-same-gaps locus contains a
defined rank-six point.

This is useful because it prevents the remaining exceptional set from being
over-described as a broad equal-gap carrier.

---

## 7. Finite exact stress test

As a diagnostic, not as part of the proof, exact rational forward-AD was
run on several thousand non-pole integer source points for
[
kappa=0
]
with the CP90 witness targets.

The determinant-zero points found in that scan all lay on either the left
or right complete-port diagonal.

No zero point in the scan was explained merely by same gap or reversal.

This is consistent with the rigorous ledger above, but no claim is made
that the port diagonals exhaust the determinant-zero hypersurface.

---

## 8. Updated rank-drop ledger

The current physical exceptional ledger is therefore:

### Paid / explicit

1. denominator and phase-zero charts — already separated in main;
2. left complete-port diagonal — universal rank drop, but root-private
   impossible;
3. right complete-port diagonal — universal rank drop, but root-private
   impossible;
4. identical center — contained in the paid diagonal intersection.

### Explicitly **not** whole rank-drop components

1. left same gap;
2. right same gap;
3. left reversed chord;
4. right reversed chord;
5. both same gaps.

### Still live

The residual bounded-degree determinant-zero set after removing the standard
denominators and the two complete-port diagonals.

Any power-rich positive-dimensional component there is genuinely new; it
cannot be dismissed by the usual coarse alignment/reflection labels.

The next step is to pull that residual determinant through the fixed
(T) and fixed-target equations and determine the endpoint projection
dimension of its irreducible components.

If a component becomes a one-dimensional exact carrier with power-rich
physical occupancy, the already-integrated cross-prime/Bombieri--Pila
payment applies.

No global STATUS.md / HANDOFF.md edit is made.
