# Fresh row-denominator quotient is the remaining secant code; GCD-spectrum pays the close branch

This note continues
[global-prime-vector-to-exact-secant-entropy.md](global-prime-vector-to-exact-secant-entropy.md)
on the unchanged original true eight-root population. It also sharpens the
denominator-only receiver independently obtained on
`research/multi-prime-entropy-denominator`.

Notation is as in the true moment projector. At exact nonzero cubic level
(t), a true row has
[
 d
e0,qquad Q,qquad ho=Q/d=u/w
]
in lowest terms, (w>0). All divisor-attached row multiplicities are
absorbed into (L=M^{o(1)}). The original row weights, outer normalization,
true prime names and projection order are not changed.

## 1. The denominator of one row is almost its linear defect

Let (g=gcd(d,Q)) in absolute value. Then
[
                         |d|=g,w.
]
The exact Newton identity used in the quadratic-mark receiver gives
[
                         gmid 2t.                           	ag{1}
]
Hence, for fixed (t) and fixed reduced row denominator (w), there are
only (L) possible exact values of (d). For each fixed (d), the
all-curves moment-plane theorem applied to the vertical line (d=d_0)
gives at most (Ln) actual private rows. Therefore
[
       #{R: t(R)=t, operatorname{den}ho(R)=w}le Ln. 	ag{2}
]
The same statement holds for the retained positive row mass, since the
existing divisor weights are part of (L).

## 2. A smaller sufficient code than the full secant denominator

Fix an anchor (R) with reduced denominator (w), and let a companion
(R') have
[
                 ho'=u'/w',qquad w'>0.
]
Define the directed fresh denominator quotient
[
                 b(R	o R'):=rac{w'}{gcd(w,w')}.           	ag{3}
]
If (c=gcd(w,w')), then (w'=cb) with (cmid w). By (1) for the
companion,
[
                 |d'|=g'w',qquad g'mid2t.
]
Thus for a **fixed value of (b)**
[
                 d'mid 2t,w,b.                            	ag{4}
]
There are only (L) signed divisor choices for (d'), and each vertical
line (d'=d_0) contains only (Ln) true rows. Consequently
[
 #{R':t(R')=t, b(R	o R')=b}le Ln.                       	ag{5}
]

More generally, it is enough to disclose a polynomial-height integer
(B=B(R,t)), chosen before seeing the companion, for which
[
                         b(R	o R')mid B.                    	ag{6}
]
Indeed (4) becomes (d'mid2twB), again leaving only divisor-many
(d')'s and then (Ln) rows. Therefore any per-anchor menu of (K)
such multiples costs
[
                         L K n^5                              	ag{7}
]
globally over at most (n^4) original first rows. A subpower menu closes
at the target scale.

In particular the whole **nested-denominator branch**
[
                         w'mid w                             	ag{8}
]
is already fifth-scale: take (b=1).

There is an equivalent still-smaller linear-defect quotient
[
 r_*(R	o R')
 =rac{|d'|}{gcd(|d'|,,2|t|w)}.                            	ag{9}
]
For a fixed (r_*), (d'mid2|t|w r_*), so (5)--(7) remain true with
(r_*) in place of (b). Prime-by-prime, (1) shows (r_*mid b).

## 3. The fresh quotient is a genuine factor of the secant denominator

Let
[
 s(R,R')=rac{ho-ho'}{d-d'}=rac{A}{v}
]
be reduced, (v>0). We claim
[
                         b(R	o R')mid v.                    	ag{10}
]
For a prime (p), write (a=v_p(w)), (a'=v_p(w')). If (a'>a),
put the difference (ho-ho') over denominator
(operatorname{lcm}(w,w')). At the (p)-part, the term coming from
(u'/w') is a unit while the term coming from (u/w) is divisible by
(p). Hence no (p)-cancellation occurs, and the reduced denominator of
(ho-ho') contains (p^{a'}), in particular (p^{a'-a}).
Dividing a reduced rational by the integer (d-d') cannot cancel any
prime already in its denominator. This proves (10).

Thus
[
                         r_*mid bmid v.                     	ag{11}
]
The current entropy chain is therefore strictly sharper than
“price the prime vector”:
[
 mathbf q
 longleftrightarrow s
 longrightarrow v
 longrightarrow b
 longrightarrow r_*,
]
where every arrow to the right discards information that is unnecessary
for the fifth-scale receiver.

The actual projector primes do not themselves pay this residual. They are
units on (C_1=dd'(d-d')), hence on (d,d'), whereas (b) and (r_*)
come precisely from prime powers newly present in the companion defect.

## 4. A global arithmetic payment for multiplicatively close row denominators

There is an unconditional global branch that can be removed without any
prime-menu argument.

For the fixed (t)-roster, group rows by their reduced denominator and
write (a_w) for the original positive row mass at denominator (w).
By (2),
[
                         a_wle Ln,qquad sum_w a_w=U_t.     	ag{12}
]
For distinct positive integers (w_1,ldots,w_K), Bondarenko--Seip's
critical GCD-matrix spectral estimate
(arXiv:1402.0249, Eq. (19)) gives
[
 sum_{i,j} c_ioverline{c_j}
 rac{gcd(w_i,w_j)}{sqrt{w_iw_j}}
 le K^{o(1)}sum_i|c_i|^2.                                  	ag{13}
]
Here (Kle U_tle Ln^2), so the spectral factor is absorbed into (L).
Apply (13) to (c_w=a_w). Since
[
 sum_w a_w^2le (max a_w)sum_w a_wle LnU_t,
]
we obtain
[
 sum_{R,R'	ext{ on }t}
 rac{gcd(w_R,w_{R'})}{sqrt{w_Rw_{R'}}}
 le LnU_t.                                                   	ag{14}
]

Define the primitive multiplicative distance
[
 Delta(R,R')
   :=rac{w_Rw_{R'}}{gcd(w_R,w_{R'})^2}.                    	ag{15}
]
The kernel in (14) is exactly (Delta^{-1/2}). Therefore
[
 #{(R,R'):Delta(R,R')le X}
 le L n U_t X^{1/2}.                                        	ag{16}
]
Summing over exact (t) and using the original first-moment bound
(sum_t U_tle Ln^4),
[
 #{(R,R'):Deltale X}
 le L n^5 X^{1/2}.                                          	ag{17}
]

Two useful consequences are immediate.

1. If (X=M^{o(1)}), the entire multiplicatively-close denominator
   branch is already (Ln^5).
2. Under a hypothetical fixed excess (E_8ge n^{5+delta-o(1)}), choose
   any fixed (0<epsilon<delta). The branch
   (Deltale n^{2epsilon}) costs at most
   (Ln^{5+epsilon}), hence is power-small relative to the excess.
   On the surviving oriented half one may assume
   [
        b(R	o R')=
        rac{w'}{gcd(w,w')}
        ge sqrt{Delta}ge n^epsilon.                     	ag{18}
   ]
   Thus every remaining hard edge carries a genuinely large fresh
   denominator factor, while retaining all original physical data.

The external input (13) is a true coefficient/spectral-norm theorem, not
the unweighted GCD-sum estimate alone; this is why it applies to the actual
denominator-class masses (a_w).

## 5. What remains after this reduction

The code-pricing problem is now narrower:

* prime-name entropy is subpower-equivalent to exact secant entropy;
* slope numerators are free by the denominator-only receiver;
* the full secant denominator can be replaced by the smaller fresh quotient
  (b), or even (r_*);
* nested and subpower-close denominator pairs are globally fifth-scale;
* on any surviving fixed-power excess one may orient the pair so that a
  polynomially large **new denominator factor** enters the companion.

What is still missing is a global payment for the large-fresh-factor
branch. A two-row point-line incidence theorem cannot do this by itself:
the exact secant carriers are thin and may vary pair by pair. The useful
next interfaces are therefore either

1. a multi-record theorem forcing reuse of the same fresh factor/carrier;
2. an inverse-sieve theorem for the directed denominator-factor graph; or
3. a signed/operator transfer that consumes the large fresh factor before
   the positive pair is collapsed.

No independent counting of the actual projector primes should be charged
again.

**The unrestricted scalar eighth remains OPEN.**
