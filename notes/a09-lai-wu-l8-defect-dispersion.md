# A09 — Lai--Wu (L^8) restriction gives a fixed-power ordinary-defect dispersion gain

Status: **PROVED external-theorem adaptation / substantive residual reduction.**

Source: Xudong Lai and Hongxu Wu, *An improved estimate for discrete (L^8) restriction on the cubic curve*, arXiv:2611.32210v1 (24 Nov 2026), Theorem 1.1.

The source theorem states that, for every (arepsilon>0),
[
int_{mathbb T^2}
left|sum_{m=1}^{N}b_m e(mx+m^3y)ight|^8dx,dy
ll_arepsilon
N^{1/2-sigma+arepsilon}
left(sum_m|b_m|^2ight)^4,
qquad
sigma=rac1{47500}.
	ag{1}
]

This note shows that (1) applies without loss to the repository's arbitrary fixed integral cubic and improves the live ((t,h))-collision budget by a fixed power.

## 1. Exact reduction of a general cubic to ((m,m^3))

Let
[
P(X)=aX^3+bX^2+cX+d,qquad a
e0,
]
and put
[
m=3aX+b.
	ag{2}
]
A direct expansion gives
[
oxed{
27a^2P(X)
=
m^3+3(3ac-b^2)m+C_P
}
	ag{3}
]
for a constant (C_P) depending only on (P).

Consider eight roots (x_1,dots,x_4,y_1,dots,y_4).  Since both sides contain four roots,
[
sum_{i=1}^4x_i=sum_{i=1}^4y_i
iff
sum_{i=1}^4m(x_i)=sum_{i=1}^4m(y_i).
	ag{4}
]
Under (4), the linear term in (3) cancels.  Hence
[
sum_{i=1}^4P(x_i)=sum_{i=1}^4P(y_i)
iff
sum_{i=1}^4m(x_i)^3=sum_{i=1}^4m(y_i)^3.
	ag{5}
]

Thus the simultaneous linear/cubic collision system for ((X,P(X))) is **exactly** the cubic-curve collision system for the affine integer coordinate (m=3aX+b).

After deleting at most (O_P(1)) initial roots if the affine progression crosses zero, and reflecting (mmapsto-m) when needed, the support lies in ([1,C_PM]).  Set the unused coefficients on that ambient interval equal to zero.  Since Lai--Wu Theorem 1.1 allows arbitrary complex coefficients, (1) applies to this fixed-step progression.

Therefore for every (Asubset[1,M]), (|A|=n),
[
oxed{
int_{mathbb T^2}
left|sum_{xin A}e(alpha P(x)+eta x)ight|^8
,dalpha,deta
ll_{P,arepsilon}
M^{1/2-sigma+arepsilon}n^4.
}
	ag{6}
]
The (O_P(1)) deleted roots contribute only a harmless lower-order term and may equally be handled by a finite partition.

## 2. New marked ((t,h))-collision budget

For any marked subfamily of four-distinct records
[
r=(x,y,z,w),qquad
t=P(x)-P(y)-P(z)+P(w),quad
h=x-y-z+w,
]
write (m_{t,h}) for its multiplicities.

Pointwise domination by the full record family and orthogonality give
[
sum_{t,h}m_{t,h}^2
le
int_{mathbb T^2}
left|sum_{xin A}e(alpha P(x)+eta x)ight|^8.
]
Combining with (6),
[
oxed{
sum_{t,h}m_{t,h}^2
ll_{P,arepsilon}
M^{1/2-sigma+arepsilon}n^4.
}
	ag{7}
]

This strictly improves the current repository bound
[
M^{o(1)}n^5.
]

At the critical scale (Masymp n^2), define
[
ho=2sigma=rac1{23750}.
]
Then
[
oxed{
sum_{t,h}m_{t,h}^2
ll
n^{5-ho+o(1)}.
}
	ag{8}
]

The saving (n^{-ho}) is fixed and independent of the hypothetical scalar excess parameter (delta).

## 3. Strengthened effective ordinary-defect support on every retained heavy level

Recall
[
{mathsf H}(t)
=
rac{m_t^2}{sum_hm_{t,h}^2}.
]
Equation (8) replaces the old global relation by
[
oxed{
sum_trac{m_t^2}{{mathsf H}(t)}
ll
n^{5-ho+o(1)}.
}
	ag{9}
]

For (L,Kge1),
[
sum_{substack{m_tge L\{mathsf H}(t)le K}}m_t
le
rac K L
sum_trac{m_t^2}{{mathsf H}(t)}
ll
rac K L,n^{5-ho+o(1)}.
	ag{10}
]

In the genuine fixed-ratio heavy branch the already-proved trimming has
[
H_{m mark}=n^{4-o(1)},
qquad
L_{m mark}=n^{1+delta/2-o(1)}.
]
Taking
[
K=n^{ho+delta/2-eta}
]
in (10) shows that only (o(n^4)) retained marked records lie on levels below this effective support.  Hence after harmless further trimming,
[
oxed{
{mathsf H}(t)
ge
n^{ho+delta/2-o(1)}
=
n^{1/23750+delta/2-o(1)}.
}
	ag{11}
]

Previously the exponent was only (delta/2-o(1)).

## 4. Stronger global ((t,h))-cell support

For the retained (n^{4-o(1)}) marked family, Cauchy and (8) give
[
#{(t,h):m_{t,h}>0}
ge
rac{n^{8-o(1)}}{n^{5-ho+o(1)}}.
]
Thus
[
oxed{
#{(t,h):m_{t,h}>0}
ge
n^{3+ho-o(1)}.
}
	ag{12}
]

The old structural input was only (n^{3-o(1)}).  We have therefore gained a fixed power in the exact projection used by A01/A02/A04.

## 5. What this does and does not close

This is a genuine residual shrink:

- every surviving heavy scalar level must disperse through an additional fixed power (n^ho) of ordinary defects;
- the global occupied ((t,h)) frontier gains the same fixed power;
- this saving remains present even as the hypothetical eighth-moment excess (delta	o0^+).

It does **not** by itself prove the normalized colored bound
[
sum_{p,t}W_p(t)^2ll n^{1+o(1)}.
]
The positive atoms (lambda_{p,e}) carry first-prime conditioning and reciprocal row normalization; they are not presently represented as one factorized coefficient sequence to which (1) can simply be applied.  Treating (7) as a weighted colored theorem would therefore be unjustified.

The correct immediate use is to feed the stronger exponent (11)--(12) into the live A01/A02/A04 colored-switching and broad-(h) arguments.

## 6. External theorem mechanism relevant to the residual

Lai--Wu's proof is unusually aligned with the repository geometry.  A large eighth moment produces integer cubic chord points in a short horizontal window with anomalously small difference set; their Proposition 2.8 proves
[
rac{|B-B|}{|B|}
gg_eta
N^{-eta}|B|^{1/31}
]
when the horizontal width is at most (XN^{-2/5}).  Their contradiction then yields the fixed saving (sigma=1/47500).

So the new power in (8) is not an unrelated restriction estimate: it is generated by the same long-chord/difference-set mechanism already present in the main residual, but now packaged as a uniform weighted theorem.

## NEXT

1. Give A01/A02/A04 the upgraded budget
   [
   sum_{t,h}m_{t,h}^2ll n^{5-1/23750+o(1)}
   ]
   and recompute their current modular/fan exponent deficits.
2. In A09, inspect whether the proof of Lai--Wu Theorem 1.1 can be localized **after** first-prime row projection.  The full weighted theorem cannot be inserted directly because of (1/N_g), but Proposition 2.8 is hereditary for arbitrary chord subsets and may survive that projection.
3. If localization preserves even a fraction of the fixed saving, it would attack the normalized zero mode rather than merely strengthen broadness.
