# Average unit AP suppliers at medium genuine labels

Freeze `y≤(log X)^{3/2}`, take `T` macroscopic, and use
`β=.7498, β'=.7496, γ=.334`. Let `K≥1` bound the proper signed
primitive strict one-score envelope at all polynomial heights `H`
used below by `K H^β X^{o(1)}`. This means the marked energy at one
nonzero literal score, with each genuine smooth label coprime to
the four roots weighted by its `γ`-power, then summed over scores and
labels. Fixed margins are uniform. The argument is relative to this
envelope, not a closure of the main energy estimate.

## 1. General bad-address ledger

Let `q∼T^ω` be any integer and `d₀∼T^δ` be smooth, with
`(q,d₀)=1`. Either factor can be identically 1, with its exponent
then zero. Set `m=q d₀, V=T^a, W=T^ζ≥1, r=ω+δ+ζ`.
Suppose `r≥a/2` (a bounded-factor overlap is harmless), and choose
fixed `t,c>0` such that `t>3c` and `r+t<a`.
Call a tag `(q,d₀)` *bad* if some interval
`I⊂[V,2V]` of length at most `V/W` and some unit address
`b mod m` contain more than `T^((a−r)/3−c)` smooth numbers.
Then
```
#bad ≪ K^(1/2) T^(ω+δ/3−s) X^o(1),
Θ = (a−r+t)/3−2c,
B = [βr−ω−(γ+1/3)δ]/2 + (β+1)t/2,
s = Θ−max(t,B).                                           (A)
```

For each bad tag fix one actual witness `(b,I)`; no sum over all
addresses or windows is incurred. Set `L=T^(a−r−t)`,
`H=T^(r+t)`. Mark each root `n` in this stock by one greedy smooth
divisor `l∈[L,yL]` and write `n=lu`. There are at most
`L^(1/3)X^{o(1)}` marks. If `N_l` is the number of roots with
this mark and `N=Σ_l N_l`, then
```
Σ_l N_l(N_l−1) ≥ N²/#marks−N ≥ T^Θ X^(-o(1)).
```
Here `t/3>c` absorbs the real diagonal. Each surviving ordered pair
has `u,u'≤2H`, `u≠u'`, `m|(u−u')`, and
`|u−u'|≪m T^t`. The mark, the cofactors, and the original roots
are units modulo `m`. For a fixed tag and a fixed genuine pair
`(u,u')`, recover `l` from the literal constraints `lu≡b mod m`
and `lu∈I`. The first gives one class modulo `m`; the second an
interval for `l` of length `≪yL/W`. Since
`L/(mW)≪T^(a−2r−t)≤1`, this leaves only `O(1+y)` marks. In
particular no factor equal to the mark menu is reinserted here.
This adapts the genuine-divisor recovery in
[mixed-cell AP, §2](polylog-friable-energy-mixed-cell-ap.md#2-a-single-prescribed-address-beyond-the-square-root-barrier).

Write `g=(u,u')` and `u−u'=mgk'`. The true gcd `g` is smooth,
coprime to `m` and at most `O(T^t)`. The normalized book is
primitive at height at most `2H/g`, and `d₀` remains a literal
strict label on its score. The integer `k'` is nonzero of magnitude
at most `O(T^t/g)`. For fixed `g`, the actual tag/score
inventory `(q,d₀,h'=mk')` is therefore at most
`T^(ω+δ/3+t)X^{o(1)}/g`. If `B_g` is its actual tagged book
count, its genuine squared ledger is at most
```
X^o(1) K (H/g)^β T^(-γδ) + O(B_g).
```
Indeed a proper comparison supplies strict `d₀`, and allocations
are divisor-many since both `q` and `d₀` divide the literal
nonzero score. At a fixed signed score only boundedly many books
sharing an absolute root can partner a specified book. This is the
proof of (4) in
[trace-marked cycles](polylog-friable-energy-trace-marked-cycles.md)
with the actual tag/score inventory in place of its uniform menu.
Cauchy and absorption of the linear term give
```
B_g ≪ X^o(1) [
 K^(1/2)(H/g)^(β/2) T^(-γδ/2)(T^(ω+δ/3+t)/g)^(1/2)
 + T^(ω+δ/3+t)/g ].
```
The exponents of `g` are `(β+1)/2>1/3` and 1, so the sums
over genuine smooth `g` cost only `X^{o(1)}` by Rankin. All
normalized heights stay polynomial since `g≪T^t`. Restoring the
subpower mark recovery and comparing with the genuine same-mark
pair lower bound proves (A).

## 2. Removal from the medium source trace

Let the source score be `h=d k`, with one literal strict smooth
label `d∼T^ν`, `.62≤ν≤.76`. When used, `q` is a genuine
ordinary factor of `k`, coprime to `d`, with
`.24≤ω≤1−ν`; the lower power comes from the rough carrier trim in
[trace-marked cycles](polylog-friable-energy-trace-marked-cycles.md).
The smooth `d₀|d` is genuine and `0≤δ≤ν`.
A bad tag extends to `(d,k)` by a smooth factor `d/d₀` and
an integer factor `k/q`. These menus have sizes at most
`T^((ν−δ)/3)X^{o(1)}` and `T^(1−ν−ω)X^{o(1)}`, respectively.
Thus the exceptional actual `(d,h)` inventory is at most
`K^{1/2} T^(1−2ν/3−s) X^{o(1)}`. The same formula includes
`q=1` or `d₀=1`. No common quotient list independent of
`d` is needed, since the proof of (4) only counts total
`(d,h)` scopes.

Put `g_ν=1−2β'+β+(γ−2/3)ν=.2506−.332666...ν`.
Applying the genuine source square ledger to that actual inventory
shows that the exceptional *weighted pair trace* is at most
```
X^o(1) [
 K^(3/4) T^(β'−(s−g_ν)/2)
 + K^(1/2) T^(2β'−β+g_ν−s) ].
```
Thus a fixed margin `s>max(g_ν,0)` removes the exceptional
tagged books below `K T^β'`. The two applications of Cauchy cost
only `K^{3/4}` on the first term, not a higher power of `K`.
Dyadic ranges cost subpowers. Choosing one actual witness tag
per original book, or using divisor-many allocations, gives the same
conclusion.

## 3. Concrete parameters

The following choices apply uniformly on the medium band. The exact
rational checks are in
[the replay](../experiments/polylog_friable_average_ap_supplier.py).

1. **Native modulus.** Take `a=1, q=1, d₀=d, δ=ν`,
   `0≤ζ≤.003, t=.037, c=.011`. Here `B>t` and
   ```
   s=(1−ν)/3−[(β−γ−1/3)/2]ν−(β/2+1/3)ζ
     −(β/2+1/6)t−2c.
   ```
   On the whole band `s−max(g_ν,0)>.0035`. All unremoved
   native moduli have the unit AP saving `T^(-.011)` at height
   `T`, with real resolution `W≤T^.003`.

2. **Ordinary modulus.** Take `a=.54, d₀=1, δ=0`,
   `.24≤ω≤1−ν, 0≤ζ≤.003, t=.005,c=.001`.
   Where `r≥.27`, one has `B<t` and
   `s=(.54−ω−ζ)/3−.005333...`,
   with `s−max(g_ν,0)>.0026`. Where `r≤.27`, use the
   individual [mixed-cell AP theorem, §2](polylog-friable-energy-mixed-cell-ap.md#2-a-single-prescribed-address-beyond-the-square-root-barrier):
   `r/a≤1/2` with a fixed positive lower margin, so it gives
   a fixed saving; take the smaller of that saving and .001.
   Thus good surviving actual `q` have a uniform power
   saving for all unit addresses at this height. They are not
   assumed smooth.

3. **Joint modulus.** Take `a=.60, δ=.43−ω`,
   `0≤ζ≤.003,t=.007,c=.002`. A greedy actual divisor
   `d₀|d` at this height exists up to a factor `y`, since
   `0<δ<ν` throughout. This makes `r=.43+ζ+o(1)`.
   Here `B<t`, so
   `s=(.60−.43−ζ)/3−.008666...`,
   with `s−max(g_ν,0)>.0026`. Consequently the unremoved
   actual joint `qd₀` has uniform one-address AP power saving
   beyond the square root of the cofactor height `V`.

These are conditional AP suppliers on surviving physical labels.
They do not by themselves bound simultaneous correlation between
many nonempty addresses or the signed ordinary receiver.

## 4. Primitive ratio extension

The same bad-tag and removal bounds hold for a **primitive ratio
address**, not just a single-root address. Set `W=1`,
`r=ω+δ`, and split `a=a₁+a₂` with `a_i>0`. Fix positive
dyadic stocks `x∼T^{a₁}, y∼T^{a₂}` of smooth roots.
Count pairs with `(x,y)=1` and `x≡b y mod m` at one unit
address `b`. Such pairs are automatically units at `m`. Call a
tag bad if this count exceeds `T^{(a−r)/3-c}` at some address.
Use the same conditions on `t,c,r,a`, with the strict extra margin
`a-r-t<r`. In particular the conclusions apply when both individual
root heights are below the modulus.

Choose separate greedy mark heights `L_i` between 1 and the
respective root heights, with `L₁L₂=T^{a-r-t}`. For example split
the logarithmic mark height in proportion to `a₁,a₂`. Write
`(x,y)=(l₁u,l₂v)` with `l_i∈[L_i,Y L_i]`, where
`Y` denotes the smoothness cutoff in this paragraph.
The cofactor product height is `H=T^{r+t}`. The mark-pair
inventory `(L₁L₂)^{1/3}X^{o(1)}` gives at least
`T^Θ X^{-o(1)}` distinct ordered same-mark-pair book pairs for
each bad tag, by the same diagonal absorption as in §1.

For two such books the crossed products
`U=u₁v₂` and `U'=u₂v₁` are smooth of height `O(H)`,
are units at `m`, and satisfy `m|(U−U')`. Their difference is
nonzero: each cofactor pair is primitive, so equality of its
positive real ratio would make the two cofactor pairs and then
the two original books identical. The actual crossed product pair
recovers its cofactor quadruple divisor-many ways. For fixed tag
and cofactor quadruple the ratio `l₁/l₂` is determined modulo
`m` by the unit address. If two candidate mark ratios agree
modulo `m`, their crossed difference is divisible by `m` and
has magnitude `O(Y² L₁L₂)<m` by the strict margin.
Their rational ratios are equal, and primitiveness of the
original books makes the marks coprime, so the mark pair is
unique. Thus no mark-pair menu is lost in projecting to
`(U,U')`.

Divide the actual smooth gcd of the crossed products, which is
coprime to `m` and divides the original short quotient
`(U−U')/m`. The normalized book has the same genuine strict
`d₀`. All remaining estimates in (A) and the exceptional
scope extension in §2 apply unchanged.

For instance take the **joint** parameters in §3 with `ζ=0` and
`a₁=a₂=.30` (or any fixed positive split of `.60`).
After removing exceptional actual source tags the number of
primitive smooth pairs in any one unit ratio address at the
surviving joint modulus `qd₀∼T^.43` is at most
`T^{(.60−.43)/3−.002}`. Bounded dyadic or smooth-cutoff factors
are absorbed by the strict margins. The replay also tests genuine
crossed product recovery and this rational mark separation.
