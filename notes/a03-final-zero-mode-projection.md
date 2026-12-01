# A03 — the remaining n-loss is exactly one physical zero-mode projection

Status: **PROVED audit / route reduction.**

Checkpoint 30 proves a direct physical family large sieve for the normalized
swapped row tensors with squared norm (n^{1+o(1)}).  This note identifies
the source of that (n) exactly.

It is not sheaf monodromy, row multiplicity, or a loose Schur estimate.
It is the projection of one genuine cross-pair scalar coordinate.

For a same-row chord pair
[
e=(x,y),qquad f=(z,w),
]
put
[
t=P(x)-P(y)-P(z)+P(w),
]
and re-pair the roots as
[
U=(x,w),qquad V=(y,z).
]
Then
[
T_U=P(x)+P(w),qquad
T_V=P(y)+P(z),
]
satisfy
[
T_U-T_V=t.
]

Let
[
A=phi(x)+phi(w),
qquad
B=phi(y)+phi(z),
qquad
phi(u)=3au^2+2bu.
]

Retaining (T_U) gives an absolute-fibre code.  Forgetting (T_U) costs
exactly the (O(n)) physical bucket that appears in checkpoint 30.
Equivalently, retaining the exact ordinary defect
[
h=(x+w)-(y+z)
]
gives A03's earlier absolute-eight fibre; the final zero mode is the
projection that forgets this one-dimensional coordinate.

## 1. Fixed (t,T,A,B) has absolute fibre

Fix
[
(t,T,A,B).
]
The outer cross pair ((x,w)) satisfies
[
P(x)+P(w)=T,
qquad
phi(x)+phi(w)=A.
]
A01's modular pair code ((T,phi	ext{-sum})) has fibre at most (6) over
a good first prime; the exact equation only decreases the actual physical
fibre.

The inner cross pair ((y,z)) satisfies
[
P(y)+P(z)=T-t,
qquad
phi(y)+phi(z)=B,
]
and therefore has at most six ordered lifts as well.

Hence
[
oxed{
#{(x,y,z,w): (t,T,A,B)	ext{ fixed}}le36.
}
	ag{1}
]

The same-row congruence is automatic from
[
T-(T-t)=tequiv0pmod p.
]

Thus the lifted cross-pair code has absolute physical fibre.

## 2. Projecting T produces exactly the O(n) bucket

Now fix only
[
(t,A,B).
]

Choose (xin A).  The quadratic equation
[
phi(w)=A-phi(x)
]
has at most two residue roots, hence at most (2n) actual ordered
((x,w)) pairs.

Each such pair fixes
[
T=P(x)+P(w).
]
For that (T), the inner pair has at most six lifts by (1).

Therefore
[
oxed{
#{(x,y,z,w):(t,A,B)	ext{ fixed}}
le12n.
}
	ag{2}
]

This is exactly the physical (12n) column bound used in checkpoint 30.

So the factor (n) in the Schur large sieve is the cost of summing the
absolute-fibre code (1) over the forgotten coordinate (T).

## 3. Ordinary defect is an equivalent exact lift coordinate

Write
[
s=x+w,qquad r=y+z.
]
Then
[
h=s-r.
]

A03 checkpoint 11 already proves the sharper exact statement
[
oxed{
(t,A,B,h)	ext{ has at most }8	ext{ ordered actual lifts}.
}
	ag{3}
]

Indeed fixed (A,B) express both pair products in terms of (s,r); with
(r=s-h), the scalar equation is quadratic in (s) when (h
e0) and
linear when (h=0,t
e0).

Thus (h) can replace (T) as the one-dimensional lift that removes the
projection loss.

## 4. Fourier interpretation

Keeping (T) (or (h)) and Fourier transforming in that coordinate gives
the target-scale lifted energy because the physical fibre is constant.

The actual scalar endpoint evaluates the corresponding auxiliary Fourier
variable at zero, summing all (T)- or (h)-slices with the same sign.

This is precisely A02's independently isolated
[
eta=0
]
obstruction.

Therefore the current n-loss has now been localized to ONE operation:

[
oxed{
	ext{constant-fibre lifted code}
longrightarrow
	ext{zero-frequency projection in }T	ext{ or }h.
}
	ag{4}
]

No further row-sheaf, resultant-energy, local-fibre, or modular marker
refinement can remove that projection by itself.

## 5. Latest A09 input and why it is not yet enough

A09 now proves a colored Lai--Wu saving
[
sum_{p,t,h}m_{p,t,h}^2
ll n^{5-ho+o(1)},
qquad
ho=1/23750,
]
and consequently every surviving heavy ((p,t)) cell has effective
ordinary-defect support
[
n^{ho+delta/2-o(1)}.
]

This confirms that the zero-mode projection in (4) is genuinely summing many
different (h)-slices.

But broad positive support alone does not cancel the zero Fourier mode.
A closing argument must retain the true signed/root phases across these
slices or use the superlinear tiny-row structure from A01.

## 6. Current exact frontier

After checkpoint 30 and the audit above:

- the induced/monomial row-family large sieve is solved internally;
- all fixed lifted fibres are constant;
- the entire unresolved loss is a one-dimensional physical projection;
- the projected coordinate is simultaneously broad in the colored Lai--Wu
  sense;
- one bad cell has superlinearly many tiny score rows.

The next theorem must therefore be a **signed zero-mode theorem** coupling
the (h)/(T) slices to the row colors, not another positive fibre bound.

Two concrete formulations are equivalent:

1. control the zero-frequency projection of the constant-fibre
   ((t,A,B,h)) code using A01's row-normalized phases; or
2. work in A01's lifted-root graph and control one common vertical shift
   realized by superlinearly many distinct horizontal colors.

That is now the narrowest A03 successor.
