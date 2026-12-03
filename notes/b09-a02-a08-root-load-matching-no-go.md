# B09/A02 — A08 matching nearly saturates the weighted rooted-load inverse

**Branch:** `research/b09-a02-moving-denominator-scalar-source-20261204-v2`  
**Status:** finite physical negative control. It rules out using rooted-load uniformity alone as the terminal argument.

The weighted pair-state refinement replaces the raw free-root factor (n) by
[
R_{3/2}(t)^2
=
left(sum_a L_a(t)^{3/2}ight)^2,
]
and the stability note shows that near equality in
[
R_{3/2}^2
le
left(sum_aL_aight)B_t
]
forces the rooted loads to lie near one common scale.

That inverse is real, but it is not by itself a contradiction.

The already-integrated A08 affine matching fixture almost exactly saturates
this Cauchy inequality while remaining a matching-only physical family.

The regression is
[
	exttt{experiments/b09_a02_a08_root_load_stress.py}.
]

---

## 1. Physical fixture

Use the exact C06/A08 fixture
[
p=10007,
]
with the 17 retained affine-family records having common
[
(g_0,h_0,eta)=(1,1,0)
]
and one common exact nonzero level
[
t_0
=
-1111111014653925143040,p^3.
]

Their 68 physical roots are all distinct.

As in the existing C06 harmonic-row stress, form **all** ordered physical
chords on those 68 roots, group them by the true first-prime row, and then
reconstruct every exact-(t_0) ordered record from the complete chord set.

The result is:

[
oxed{
68	ext{ active rows},
qquad
68	ext{ exact-}t_0	ext{ records},
qquad
C_g(t_0)=1	ext{ on every active row}.
}
	ag{1}
]

Thus this is exactly the known linear matching boundary, not a hidden dense
cycle carrier.

---

## 2. Exact row statistics

With
[
m_R=rac1{N_{g(R)}},
]
the complete exact-level statistics are

[
oxed{
A_{t_0}=rac{91}{3},
}
	ag{2}
]

[
oxed{
J_{t_0}=rac{509}{36},
}
	ag{3}
]

and

[
oxed{
H_p(t_0)=rac{91}{3}.
}
	ag{4}
]

The equality (A_{t_0}=H_p(t_0)) is special to this fixture because every
active row has exactly one exact-(t_0) record.

---

## 3. Exact rooted-load distribution

For every physical root (a), define
[
L_a(t_0)
=
sum_{substack{R:,ain V(R)}}
rac1{N_{g(R)}}.
]

The 68 roots have the exact distribution

[
oxed{
egin{array}{c|c}
L_a(t_0)&#{a}\ hline
4/3&4\
3/2&8\
5/3&24\
2&32
end{array}
}
	ag{5}
]

so every root load lies in the narrow interval
[
rac43le L_a(t_0)le2.
	ag{6}
]

The first and second rooted moments are

[
oxed{
sum_aL_a(t_0)
=
rac{364}{3}
=
4A_{t_0},
}
	ag{7}
]

[
oxed{
B_{t_0}
=
sum_aL_a(t_0)^2
=
rac{1978}{9}.
}
	ag{8}
]

Numerically,
[
R_{3/2}(t_0)
=
sum_aL_a(t_0)^{3/2}
approx163.00478726936538.
	ag{9}
]

---

## 4. Cauchy efficiency is almost one

Define
[
ho_{t_0}
=
rac{R_{3/2}(t_0)^2}
{left(sum_aL_a(t_0)ight)B_{t_0}}.
]

The regression gives

[
oxed{
ho_{t_0}
approx0.9964070964.
}
	ag{10}
]

Thus the stability inequality from
`b09-a02-root-load-stability-inverse.md`
is almost perfectly saturated.

The root loads are indeed nearly uniform, exactly as the equality analysis
predicts.

Yet the underlying exact-level record family is only the known A08
matching boundary.

---

## 5. Consequence

The following terminal strategy is therefore invalid:

[
	ext{large weighted pair-state trace}
Longrightarrow
	ext{near-uniform rooted loads}
Longrightarrow
	ext{contradiction}.
]

The second implication is false even on the existing fully physical finite
stress.

Near-uniform reciprocal rooted load is compatible with:

- one exact nonzero level;
- many distinct true first-prime rows;
- true row populations restored from the complete chord set;
- pairwise distinct physical roots;
- matching-only reuse.

This does not prove an asymptotic counterexample to the scalar theorem.
It proves that **rooted-load regularity alone is not the missing arithmetic
input**.

---

## 6. What the scalar failure must add

The A08 family is the sharp linear boundary already identified by C06.

The scalar inverse supplies more:

[
oxed{
	ext{superlinear row/endpoint reuse}
}
]

on the same hard exact level, after the shared-root and harmonic routing.

Therefore the next B09/A02 step must use a feature absent from the A08
matching:

1. a genuine cycle or common-boundary theta;
2. repeated use of rooted-load mass across several compatible outer states;
3. a non-coboundary full-path B09/A02 return quantity;
4. or an arithmetic theorem showing that the near-uniform rooted load cannot
   persist once that superlinear reuse is imposed.

Pointwise bounds such as
[
L_all n^{o(1)}
quad	ext{or}quad
H_p(t)ll n^{o(1)}
]
are not aligned with the known boundary geometry.

---

## 7. Projection-order implication

This stress also clarifies the role of the moving-denominator work.

The exact moving-denominator Fourier lift, the weighted pair-state refinement,
and the rooted-to-harmonic bridge are all legal.  But none creates an
independent spectral coordinate.

The A08 fixture shows that after those legal reductions, a regular matching
can still saturate the purely positive/root-load inequalities.

So the next gain has to occur **after** the scalar failure has produced
superlinear physical reuse, not by extracting another marginal from one
record or one root.

---

## 8. Verdict

**FINITE PHYSICAL NEGATIVE CONTROL**
[
ho_{t_0}approx0.9964
]
on an exact-level matching-only family.

**RULED OUT AS TERMINAL**
Near equality in the rooted (L^{3/2}) interpolation.

**LIVE SUCCESSOR**
Couple the stable rooted-load carrier to the superlinear same-level
cycle/theta forced by the harmonic inverse, and use a genuinely multi-edge
B09/A02 invariant there.
