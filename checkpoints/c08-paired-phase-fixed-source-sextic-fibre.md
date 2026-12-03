# C08 checkpoint 06 — fixed physical source + paired B09 phases has at most twelve residue targets

**Status: PROVED local paired-phase rigidity on the active prime pool.**

Checkpoint 05 rules out an ambient bounded fibre for
[
(r,lambda,mu):
]
the source itself can move along a one-dimensional family.

The correct local statement is stronger in the direction needed by an
operator argument:

> once the physical source chord is fixed, the two B09 phases cut the
> target chord to constant residue multiplicity.

For the existing prime restriction
[
pequiv11pmod{12},
]
the bound is at most (12).

This is compatible with linear matching controls: the family may have
linearly many sources, but every one source has only bounded multiplicity
at one prescribed paired-phase value.

## 1. Midpoint-gap coordinates

Work with
[
P_kappa(X)=X^3+kappa X
]
over a good field of characteristic (p>3).

Fix the physical source chord
[
(x,y)
=
left(m+rac j2,m-rac j2ight),
qquad j
e0,
]
and write its row
[
g=P(x)-P(y)
=
rac j4left(j^2+4kappa+12m^2ight).
]

Put
[
oxed{
R=rac{g}{j^2}.
}
	ag{1}
]

Write a target chord as
[
(z,w)
=
left(n+rac d2,n-rac d2ight),
qquad d
e0.
]

Retain the fully generic B09 chart, so the original and crossed row
denominators and both cross gaps are nonzero.

Fix the two B09 phase values
[
lambda,muinmathbf F_p.
]

## 2. The first phase determines (n^2) from the target gap

The original B09 phase is
[
lambda
=
rac jdrac{P(z)-P(w)}{g}
-
rac dj.
	ag{2}
]

Since
[
P(z)-P(w)
=
rac d4left(d^2+4kappa+12n^2ight),
]
equation (2) is equivalent to
[
oxed{
n^2
=
N(d)
:=
rac{
4lambda Rj+4Rd-d^2-4kappa
}{12}.
}
	ag{3}
]

Thus after the source and (lambda) are fixed, every target lies on one
explicit quadratic midpoint-gap conic.

## 3. Reduce the second B09 phase modulo the first conic

Let
[
ho=P(z)-P(x),qquad
delta=g-igl(P(z)-P(w)igr),
]
and
[
eta=rac{z-x}{w-y}.
]
The switched phase is
[
mu
=
etaleft(1+rac{delta}{ho}ight)
-eta^{-1}.
	ag{4}
]

Clear only the nonzero denominators from (4), and then reduce the resulting
cubic polynomial in (n) modulo
[
n^2-N(d)=0.
]

The remainder is linear:
[
oxed{
2A(d)n-B(d)=0,
}
	ag{5}
]
where
[
egin{aligned}
A(d)
={}&
2mu d^2
+(mu R-6m)d\
&+
2kappamu+lambdamu Rj+6jm,
end{aligned}
	ag{6}
]
and
[
egin{aligned}
B(d)
={}&
2d^3
+igl(j-(3mu+2)Rigr)d^2\
&+
igl(
4kappa
-3lambdamu Rj
-2lambda Rj
-j^2
igr)d\
&+
4kappamu m-4kappa j
-4lambda Rj^2
+3mu Rj^2
+2mu Rjm\
&qquad
+4mu j^2m
+2Rj^2
-2j^3.
end{aligned}
	ag{7}
]

No division by (A(d)) is needed for the argument.

## 4. The target gap obeys a genuine sextic

Every physical solution of (3) and (5) must satisfy
[
oxed{
F(d):=
B(d)^2-4A(d)^2N(d)=0.
}
	ag{8}
]

Because (N(d)) has denominator (12), multiply by (3) (or any fixed
nonzero scalar) to clear the harmless denominator.

The leading terms are
[
B(d)=2d^3+O(d^2),
]
[
A(d)=2mu d^2+O(d),
]
[
N(d)=-rac1{12}d^2+O(d).
]
Hence the cleared sextic has leading coefficient
[
oxed{
4(mu^2+3).
}
	ag{9}
]

In particular its degree is exactly six whenever
[
mu^2+3
e0.
]

## 5. Why the existing prime pool removes the only leading-coefficient exception

The project already restricts the live first-prime pool to
[
pequiv11pmod{12}.
]
Therefore
[
pequiv2pmod3.
]

If
[
mu^2=-3,
]
then the quadratic
[
X^2+X+1
]
would have a nontrivial root, since its discriminant is (-3).
That would give a nontrivial cube root of unity in (mathbf F_p), which
exists iff
[
pequiv1pmod3.
]

Contradiction. Hence
[
oxed{
mu^2+3
e0
quad	ext{for every }muinmathbf F_p
}
	ag{10}
]
on the active prime pool.

Thus (8) has at most six target-gap residues (d).

For each (d), equation (3) has at most two midpoint values (n).
Even if (A(d)=B(d)=0), this same two-valued bound from (3) remains valid.

Therefore
[
oxed{
#{(z,w):
(x,y),lambda,mu	ext{ fixed and B09-generic}}
le12.
}
	ag{11}
]

At the physical critical scale, the standard
[
M/p=M^{o(1)}
]
lifting convention turns this into an
[
M^{o(1)}
]
physical target fibre.

## 6. Exact regression

The standard-library finite-field regression
[
	exttt{experiments/c08_paired_phase_fixed_source_fibre.py}
]
(commit `64b364644e882b14c208df57bb4828f796f00960`)
enumerates the fully generic chart for
[
p=11,23
]
and verifies that every fixed
[
(x,y,lambda,mu)
]
target fibre is at most (12).

The observed maxima are smaller; the theorem only needs the uniform
algebraic bound.

## 7. Relation to checkpoint 05

There is no contradiction.

Checkpoint 05 proves that the global code
[
(r,lambda,mu)
]
has one-dimensional ambient fibres because the **source chord is allowed to
move**.

The present theorem says that along each fixed source chord, a prescribed
paired-phase value has bounded target multiplicity.

So the sharp picture is:

- moving source: linear-size matching fibres are allowed;
- fixed source: paired phase target fibre is constant;
- therefore any large obstruction must come from reuse **across many
  different sources**, not from a fat phase fibre at one source.

This is exactly the regime where a (C_4)/codegree or square-function
argument can gain.

## 8. Operator consequence and limitation

For each fixed source chord (c), the pushforward
[
dlongmapsto(lambda(c,d),mu(c,d))
]
has multiplicity at most (12) on the generic residue chart.

Consequently, for arbitrary target coefficients (f_d),
[
oxed{
sum_{lambda,mu}
left|
sum_{d:,(lambda(c,d),mu(c,d))=(lambda,mu)}
f_d
ight|^2
le
12sum_d|f_d|^2.
}
	ag{12}
]

This is a genuine **row-wise Bessel bound** for the paired-phase map.

It does **not** yet give a global vertex-to-phase square function after
summing over all source chords; the same target coefficient may appear for
many different sources.  That cross-source replication is now the only
remaining multiplicity in this local paired-phase interface.

## 9. Highest-value successor

Do not prove another one-source fibre theorem.

The next exact target is the cross-source codegree:

> for two distinct physical source chords (c_1,c_2), bound the weighted
> number of targets (d) for which their paired B09 phase outputs satisfy
> the same character/frequency constraints that survive the fourth trace.

A successful (K_{2,C})-type theorem, or an averaged substitute retaining
the original row weights, would combine:

1. main's vertex-anchored row-to-cofactor Mellin square function;
2. the one-source Bessel bound (12);
3. the genuinely nonseparable paired B09 phase.

That is the correct sparse-physical successor to the ambient no-go.
