# Reducible native columns for all integral depressed cubics

The complete [reducible-column deletion](pinned-two-column-sextic-width-cut.md#4-the-entire-reducible-column-sector-is-removable-at-the-source-scale) extends from pure cubes to an integral depressed cubic (f(X)=X^3+kX), including both genuinely singular values of the rational-root norm. Off this deletion, and one further exact repeated-(K_b) deletion, any number of different true columns with supplied actual starts have independent polynomial squareclasses for general (k). This does not force a short menu of those starts.

Keep the actual square-depth graph notation and the
[previous zero-coupled-norm deletion](general-cubic-pinned-length-graph-norm-cut.md#1-global-homogeneous-deletion-for-the-original-real-marks). In particular set
[
 h_A=q^2 a,quad h_B=q^2 b,quad
 D=f(z_B)-f(z_A)
e0,quad C=D/q^2,quad
 K_b=4C+q^4 b^3+4k b ,
]
with real signed lengths (a,b
e0), native prime (q>3) at critical scale, and all regular root derivatives. Put (T=u_B+v_B
e0).
If (v) is the actual lower-sign start of the (A) chord, set (u=v+q^2a). For the upper-sign role, reflect both endpoints to take (v=-u_A,u=-v_A); this keeps the length and the true score. In each orientation (f'(v)) is a (q)-unit. The exact hypothetical (B) square is
[
  3bT^2=P_{b,v}(a),qquad
  P_{b,v}(X)=4q^4X^3+12q^2vX^2+(12v^2+4k)X-K_b .
                                                               	ag{1}
]
All input heights are polynomial in (M); a fixed (k) certainly suffices, and the proof also permits a single polynomial-height integral (k) for the whole input.

## 1. Complete deletion of reducible (P_{b,v})

The subfamily (K_b=0) already costs
(O_eta(M^eta n^2(1+M/Q^2))). Choose the actual (z)-pair and its genuine (q) from the nonzero square gap in (O(n^2)) ways up to a divisor factor. The polynomial equation (K_b=0) gives at most three signed (b)'s; for each there are (O(1+M/Q^2)) possible signed (a)'s and a divisor cap on the nonzero coupled center norm. A final real nonzero own gap attaches (p) and its rows. Below keep (K_b
e0).

A rational root of (1) gives a rational (r) with
[
 f(r)-f(v)=q^2K_b/4,qquad
 3bq^2 T^2=4(f(u)-f(r))
            =4(u-r)(u^2+ur+r^2+k).                             	ag{2}
]
It is integral: for a reduced rational (r=m/d), the numerator (m^3+k m d^2) is coprime to (d), so the reduced denominator in (f(r)) is (d^3), which must divide 4. Its polynomial height follows by the root bound. At a fixed (z)-pair, native (q), and signed (b), the first equation is a **nonzero** exact binary score. Its divisor-thin factorization gives (O_eta(M^eta)) possible (r,v), by choosing the signed divisor (r-v), then solving a quadratic with nonzero leading coefficient (3(r-v)).

Suppose neither (3r^2+k) nor (3r^2+4k) vanishes. The two factors (u-r,F_2=u^2+ur+r^2+k) in (2) are nonzero by (bT
e0). Their gcd divides (3r^2+k). Hence the signed squarefree part (e) of (F_2) is supported on primes of (6bq(3r^2+k)). For each of its (O_eta(M^eta)) choices, write (F_2=e z_0^2). Then
[
           (2u+r)^2-4e z_0^2=-(3r^2+4k)
e0 .                  	ag{3}
]
The distinction between (3r^2+k) in the gcd and (3r^2+4k) in the norm is essential. The nonzero binary norm bound includes either sign of (e) and the split case. It gives divisor-many (u)'s, hence (T) up to sign and the four actual chords. These are counted after the (z)-pair, (q), and (b) without a charge for (a) or a free prime band.

The exceptional (r)'s lie in a set of at most four integers determined by (k). They should instead be counted with the actual (v) first. At any such (r), (qmid r) would give (kequiv0mod q), then (f(v)equiv f(r)equiv0mod q) would force (qmid v), inconsistent with (f'(v)) a unit. In the first exceptional case (k=-3r^2), one has
[
        f(X)-f(r)=(X-r)^2(X+2r).
]
From regularity and (2), (q
mid v-r), so the actual (v), and hence (u), have (q^2mid X+2r). In the other exceptional case (k=-3r^2/4), one has
[
        f(X)-f(r)=(X-r)(X+r/2)^2 .
]
The even integer (r) makes the second expression integral. Regularity forces (q
mid v+r/2), so both actual endpoints satisfy (q^2mid X-r). The two exceptional cases can coincide only at (r=k=0), already impossible at a regular derivative with (2).

In each exceptional case choose (r) from the fixed finite set and the actual signed (v) in at most (n) ways. The rare prime (q) attaches by (q^2mid f(r)-f(v)
e0), at divisor cost. Each signed (b) in its real range determines the exact (D) by (2), so the actual (z)-pair is recovered by the nonzero binary score. For (u) there is considerably more than a (q)-residue: write (h=(u+2r)/q^2) in the first case, (h=(u-r)/q^2) in the second. In (2) the other factor is an exact square, leaving (h/(3b)) a nonzero rational square. The shifted root reference (-2r) or (r) is within (O(Q^2)) of its residue representative but can itself be very large when (k) varies. This is harmless: the actual (u)-range puts (h) in one real interval of length (O(M/Q^2)), not necessarily centered at zero. In a fixed signed squareclass the number of integer points in any such interval is (O(1+sqrt{M/Q^2})), since the gaps between consecutive square multiples increase with their magnitude. Recover (T), then both (B) endpoints and the actual (p) as before. The total exceptional cost is thus
[
             O_etaigl(M^eta n(1+M/Q^2)^{3/2}igr).
]
At critical height (Masymp n^2, Q=n^{1/2+eta}) this is smaller than the common (O_eta(M^eta n^2(1+M/Q^2))) reducible-cut cost. All of these counts work for both real endpoint roles and after interchanging (A,B) and negating (C).

## 2. Making the general survivor genuinely independent

For fixed (k) and sufficiently large (q), distinct normalized lengths (b_1,b_2) have distinct (K)'s. If (k) is allowed polynomial height, any equality for (b_1
e b_2) instead gives
[
 q^4(b_1^2+b_1b_2+b_2^2)=-4k .
]
If (k=0) this is impossible. Otherwise for any fixed (q) the **whole set** of participating (b_1)'s is divisor-thin by the definite quadratic norm for (b_1^2+b_1b_2+b_2^2) at its nonzero level. Delete all edges in these columns: at each actual (z)-pair and (q), choose the divisor-size (b) menu, then an actual (a) from its physical range, and complete by the surviving nonzero coupled norm. This again costs (O_eta(M^eta n^2(1+M/Q^2))), not a sum of losses over a newly supplied independent prime band.

On the survivor, at any specified real starts the monic-normalized polynomials (1) for distinct columns differ (compare the quadratic coefficient if the starts differ, or (K_b) otherwise). They are irreducible over (mathbb Q), hence separable in characteristic zero and pairwise coprime over (mathbb C). Their squareclasses are therefore multiplicatively independent in (mathbb C(X)^*) by the valuation at any root belonging to one of them. This gives the exact [multiquadratic center-sum determinant caps](pinned-two-column-sextic-width-cut.md#determinant-cap-in-the-common-rows) for general depressed cubics, in all the same conditional bounds with actual starts. The purely combinatorial ample-codegree and endpoint-diversity conclusions depend only on those and the unchanged true score divisor bounds. They do not absorb a free enumeration of all moving starts.

[Exact constant, regularity and signed-squareclass regression](../experiments/general_cubic_reducible_native_columns_checks.py).


## 3. Two genuine exceptional marked examples

With actual primes (p=5,q=7) and rational root (r=2), the two
rows below each give six distinct positive actual roots,
common score (f(z_A)+f(u_A)-f(v_A)=f(z_B)+f(u_B)-f(v_B)),
three genuine (q)-gaps of exact depth two at derivative-separated
unit (q)-rows, and the three genuine own-(p) congruences
(they need not have exact depth one):
[
egin{array}{c|rrrrrr}
 k&z_A&z_B&u_A&v_A&u_B&v_B\
 -12&4052&3954&1037228&1662&21782138&21781354\
 -3&18224&16901&39875810&1864&1116531185&1116514231
end{array}
]
The first has (3r^2+k=0) and the second has (3r^2+4k=0).
Both satisfy (K_b
e0), the actual nonzero coupled norm,
and (2) with the displayed integer (r).
This is an exact local fixture for each branch, not an
asymptotic claim about their occupancy.
