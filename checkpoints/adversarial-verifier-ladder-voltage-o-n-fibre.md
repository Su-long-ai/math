# Adversarial verifier — nonresonant ladder voltage packet has (O(n)) fibre without fixing the absolute score base

**Input:** `notes/main-parallel-ladder-side-voltage-fibre.md`.

**Status:** proved a stronger deterministic fibre consequence useful for TT* collision counting. It is not a Fourier saving.

Use the genuine ladder scores
[
d(a)=s,quad d(b)=s+D,quad
d(a')=s+Delta,quad d(b')=s+D+Delta
]
and ordinary gaps
[
J(a)=A,quad
J(b)=A+u,quad
J(a')=A+e,quad
J(b')=A+e+u'.
]

On the clean branch, the deterministic four-side voltage has the affine law
[
mathscr V_square
=
rac{
Amathscr R
+
e u(e+u')
[D(u-u'-e)-Delta u']
}{
e u u'(u-e-u')
},
	ag{1}
]
with
[
mathscr R
=
D e(u+u')(u-u'-e)
+
Delta uu'(u-u'-2e).
	ag{2}
]

## 1. Nonresonant voltage fixes the absolute base gap

If
[
mathscr R
e0,
]
then fixed
[
(D,Delta,u,u',e,V)
]
with
[
mathscr V_square=V
]
determines
[
oxed{A=J(a)}
]
uniquely.

No absolute score (s) has been fixed.

## 2. One base gap gives at most (n) physical starting chords

Fix the nonzero/live oriented gap (A).

A physical starting chord is
[
a=(x,y),
qquad
x-y=A,
qquad
x,yin A_{m root}.
]

Choosing (yin A_{m root}) determines (x=y+A). Hence there are at most
[
oxed n
	ag{3}
]
actual starting chords with this oriented gap.

Equivalently, the possible base scores
[
s=P(x)-P(y)
]
on one fixed physical gap are supported on at most (n) actual chords.

## 3. The other three chords have constant fibres once (a) is chosen

Fix one such starting chord (a), hence its exact score (s).

Then:

- (b) has exact score (s+D) and oriented gap (A+u);
- (a') has exact score (s+Delta) and oriented gap (A+e);
- (b') has exact score (s+D+Delta) and oriented gap (A+e+u').

For a depressed cubic, fixed exact score and fixed nonzero oriented gap give at most two physical ordered chords.

Therefore, after (a) is fixed, the number of triples
[
(b,a',b')
]
is at most
[
2^3=8.
]

Thus
[
oxed{
#{
	ext{physical ladders with fixed }
(D,Delta,u,u',e,V)
}
le 8n
}
	ag{4}
]
on the clean nonresonant branch, up to the fixed role/orientation constant.

Endpoint privacy and all original masks only decrease the fibre.

## 4. Resonant branch remains explicit and low-entropy in (e)

If
[
mathscr R=0,
]
then for fixed
[
(D,Delta,u,u')
]
the resonance is a nonzero quadratic polynomial in (e), so
[
oxed{
#{e:mathscr R=0}le2.
}
	ag{5}
]

Thus failure of the (O(n)) voltage fibre cannot diffuse over many vertical ordinary-gap offsets for one horizontal packet.

It is routed to at most two exact (e)-values and the explicit characteristic-zero slope-defect cancellation
[
kappa_0+kappa_1=0.
]

## 5. TT* use and projection-order guardrail

Equation (4) is a genuine deterministic collision theorem.

For a TT* state which already retains
[
(D,Delta,u,u',e),
]
one prescribed voltage cell has only (O(n)) physical ladders.

What it does **not** imply is a free
[
p^{-1}
]
saving in the final scalar contraction.

If
[
M_V
=
sum_{	ext{ladders with voltage }V}w(	ext{ladder}),
]
then a scalar positive sum sees
[
sum_VM_V,
]
whereas an orthogonal voltage decomposition controls
[
sum_VM_V^2.
]

A bounded fibre does not identify these two quantities. The union over voltage cells must still be paid, or the voltage must be supplied as a genuine physical Fourier/projector coordinate before scalar synthesis.

So the correct use is:

[
oxed{
	ext{bounded voltage cell}
+
	ext{legal TT*/Hilbert placement}
Longrightarrow
	ext{potential one-power gain},
}
]
not bounded fibre alone.

## 6. Verdict

**PROVED**
[
oxed{
(D,Delta,u,u',e,V), mathscr R
e0
Longrightarrow
O(n)	ext{ physical ladders}.
}
]

**RESONANCE**
[
oxed{
(D,Delta,u,u')Longrightarrow
le2	ext{ resonant }e	ext{-values}.
}
]

**OPEN**
legal aggregation / projector placement of this deterministic voltage label inside the centered row-normalized scalar operator.
